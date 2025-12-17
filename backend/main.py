from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime, timedelta
import random

app = FastAPI(title="IHMS API", version="1.0.0")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data Models
class EmergencyCase(BaseModel):
    id: str
    type: str
    ambulanceStatus: str
    eta: int
    destinationER: str
    sosSource: str
    patientId: str
    priority: str
    timestamp: datetime

class MedicationAlert(BaseModel):
    id: str
    patientId: str
    drugs: List[str]
    riskLevel: str
    actionTaken: str
    timestamp: datetime
    doctorId: str

class HospitalStats(BaseModel):
    opdVisitsToday: int
    currentIPDPatients: int
    icuOccupancy: int
    emergencyCasesToday: int
    medicationAlertsToday: int
    doctorsOnDuty: int
    avgWaitingTime: int
    bedAvailability: dict
    dischargesPlanned: int

class PregnancyCare(BaseModel):
    activeCases: int
    highRiskCases: int
    upcomingANCVisits: int
    emergencyAlerts: int

class AccessibilityCare(BaseModel):
    totalUsers: int
    breakdown: dict
    voiceSOSTriggers: int

# Sample Data Generation
def generate_emergency_cases():
    cases = []
    emergency_types = ['ACCIDENT', 'STROKE', 'CHEST_PAIN', 'PREGNANCY', 'OTHER']
    statuses = ['ASSIGNED', 'EN_ROUTE', 'REACHED', 'TRANSPORTING']
    sources = ['APP', 'VOICE', 'WEARABLE']
    priorities = ['HIGH', 'MEDIUM', 'LOW']
    
    for i in range(5):
        cases.append(EmergencyCase(
            id=f"EMG-2024-{i+1:03d}",
            type=random.choice(emergency_types),
            ambulanceStatus=random.choice(statuses),
            eta=random.randint(5, 30),
            destinationER=f"ER-{random.randint(1, 3)}",
            sosSource=random.choice(sources),
            patientId=f"PT-{random.randint(7000, 9999)}",
            priority=random.choice(priorities),
            timestamp=datetime.now() - timedelta(minutes=random.randint(10, 120))
        ))
    return cases

def generate_medication_alerts():
    alerts = []
    drug_combinations = [
        ['Warfarin', 'Aspirin'],
        ['Lisinopril', 'Potassium Supplements'],
        ['Simvastatin', 'Clarithromycin'],
        ['Digoxin', 'Amiodarone'],
        ['Metformin', 'Iodinated Contrast']
    ]
    risk_levels = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']
    actions = ['BLOCKED', 'OVERRIDDEN', 'MODIFIED']
    
    for i in range(5):
        alerts.append(MedicationAlert(
            id=f"MED-2024-{i+1:03d}",
            patientId=f"PT-{random.randint(7000, 9999)}",
            drugs=random.choice(drug_combinations),
            riskLevel=random.choice(risk_levels),
            actionTaken=random.choice(actions),
            timestamp=datetime.now() - timedelta(hours=random.randint(1, 8)),
            doctorId=f"DR-{random.randint(1, 999):04d}"
        ))
    return alerts

# API Endpoints
@app.get("/")
async def root():
    return {"message": "IHMS API is running"}

@app.get("/api/hospital/stats", response_model=HospitalStats)
async def get_hospital_stats():
    return HospitalStats(
        opdVisitsToday=random.randint(300, 400),
        currentIPDPatients=random.randint(150, 200),
        icuOccupancy=random.randint(15, 25),
        emergencyCasesToday=random.randint(20, 30),
        medicationAlertsToday=random.randint(5, 15),
        doctorsOnDuty=random.randint(35, 50),
        avgWaitingTime=random.randint(20, 40),
        bedAvailability={
            "general": random.randint(50, 80),
            "icu": random.randint(3, 8)
        },
        dischargesPlanned=random.randint(15, 30)
    )

@app.get("/api/emergency/cases", response_model=List[EmergencyCase])
async def get_emergency_cases():
    return generate_emergency_cases()

@app.get("/api/medication/alerts", response_model=List[MedicationAlert])
async def get_medication_alerts():
    return generate_medication_alerts()

@app.get("/api/pregnancy/care", response_model=PregnancyCare)
async def get_pregnancy_care():
    return PregnancyCare(
        activeCases=random.randint(140, 170),
        highRiskCases=random.randint(20, 30),
        upcomingANCVisits=random.randint(40, 50),
        emergencyAlerts=random.randint(0, 5)
    )

@app.get("/api/accessibility/care", response_model=AccessibilityCare)
async def get_accessibility_care():
    return AccessibilityCare(
        totalUsers=random.randint(80, 100),
        breakdown={
            "visuallyImpaired": random.randint(30, 40),
            "hearingImpaired": random.randint(25, 35),
            "motorDisabled": random.randint(25, 35)
        },
        voiceSOSTriggers=random.randint(10, 20)
    )

@app.get("/api/medication/alerts/7days")
async def get_medication_alerts_7days():
    days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    data = []
    for day in days:
        data.append({
            "day": day,
            "critical": random.randint(1, 5),
            "high": random.randint(3, 10),
            "medium": random.randint(8, 15),
            "low": random.randint(5, 12)
        })
    return data

@app.get("/api/emergency/trends")
async def get_emergency_trends():
    months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    data = []
    for month in months:
        data.append({
            "month": month,
            "accidents": random.randint(40, 65),
            "strokes": random.randint(20, 35),
            "chestPain": random.randint(65, 80),
            "pregnancy": random.randint(10, 25),
            "other": random.randint(30, 50)
        })
    return data

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)