from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import json

try:
    from ortools.linear_solver import pywraplp
except ImportError:
    pywraplp = None

# Initialize FastAPI app
app = FastAPI(title="Route Planning API", version="1.0.0")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data Models
class Location(BaseModel):
    id: int
    name: str
    latitude: float
    longitude: float
    demand: int = 0

class Vehicle(BaseModel):
    id: int
    capacity: int
    start_location: int
    end_location: int

class RoutingRequest(BaseModel):
    locations: List[Location]
    vehicles: List[Vehicle]
    distance_matrix: List[List[int]]

class Route(BaseModel):
    vehicle_id: int
    locations: List[int]
    distance: int
    load: int

class RoutingResponse(BaseModel):
    routes: List[Route]
    total_distance: int
    status: str

# Helper function to calculate distances (simplified)
def calculate_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> int:
    """Simplified distance calculation using Manhattan distance"""
    return int(abs(lat1 - lat2) * 111000 + abs(lon1 - lon2) * 111000)

# API Endpoints
@app.get("/")
async def root():
    return {"message": "Route Planning API is running"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.post("/optimize-routes", response_model=RoutingResponse)
async def optimize_routes(request: RoutingRequest):
    """
    Optimize vehicle routing using simplified algorithm
    """
    try:
        locations = request.locations
        vehicles = request.vehicles
        distance_matrix = request.distance_matrix
        
        # Simple greedy routing algorithm
        routes = []
        total_distance = 0
        unvisited = set(range(1, len(locations)))  # Exclude depot (0)
        
        for vehicle in vehicles:
            current_loc = vehicle.start_location
            route_locs = [current_loc]
            route_distance = 0
            route_load = 0
            
            # Greedy approach: visit nearest unvisited location
            while unvisited:
                nearest = None
                nearest_dist = float('inf')
                
                for loc_id in list(unvisited):
                    dist = distance_matrix[current_loc][loc_id]
                    if dist < nearest_dist:
                        nearest_dist = dist
                        nearest = loc_id
                
                if nearest is None:
                    break
                
                # Check capacity
                next_demand = locations[nearest].demand
                if route_load + next_demand <= vehicle.capacity:
                    route_locs.append(nearest)
                    route_distance += nearest_dist
                    route_load += next_demand
                    unvisited.remove(nearest)
                    current_loc = nearest
                else:
                    break
            
            # Return to start location
            route_distance += distance_matrix[current_loc][vehicle.end_location]
            route_locs.append(vehicle.end_location)
            
            routes.append(Route(
                vehicle_id=vehicle.id,
                locations=route_locs,
                distance=route_distance,
                load=route_load
            ))
            
            total_distance += route_distance
        
        return RoutingResponse(
            routes=routes,
            total_distance=total_distance,
            status="success"
        )
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/calculate-distance-matrix")
async def calculate_distance_matrix(locations: List[Location]):
    """
    Calculate distance matrix for given locations
    """
    try:
        n = len(locations)
        matrix = []
        
        for i in range(n):
            row = []
            for j in range(n):
                if i == j:
                    row.append(0)
                else:
                    distance = calculate_distance(
                        locations[i].latitude,
                        locations[i].longitude,
                        locations[j].latitude,
                        locations[j].longitude
                    )
                    row.append(distance)
            matrix.append(row)
        
        return {"distance_matrix": matrix}
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
