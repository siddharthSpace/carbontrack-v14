import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calculator as CalcIcon, 
  Zap, 
  Car, 
  Bike,
  Home,
  Users,
  Building2,
  RotateCcw, 
  Info,
  X,
  ExternalLink,
  MapPin,
  Phone,
  Mail
} from "lucide-react";
import { Card } from "../components/ui/card.jsx";
import { Slider } from "../components/ui/slider.jsx";
import { Button } from "../components/ui/button.jsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs.jsx";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../components/ui/dialog.jsx";
import { Badge } from "../components/ui/badge.jsx";

export function Calculator() {
  const [activeTab, setActiveTab] = useState("individual");
  const [showCreditOptions, setShowCreditOptions] = useState(false);
  
  // Individual calculator states
  const [houseSize, setHouseSize] = useState([1000]);
  const [electricity, setElectricity] = useState([300]);
  const [vehicleType, setVehicleType] = useState("none"); // "none", "bike", "car", "both"
  const [bikeQuantity, setBikeQuantity] = useState([1]);
  const [carQuantity, setCarQuantity] = useState([1]);
  const [fuelConsumption, setFuelConsumption] = useState([50]);
  const [lpgCylinders, setLpgCylinders] = useState([2]);
  const [individualResult, setIndividualResult] = useState(null);
  
  // Company calculator states
  const [officeSpace, setOfficeSpace] = useState([5000]);
  const [employees, setEmployees] = useState([50]);
  const [companyElectricity, setCompanyElectricity] = useState([5000]);
  const [companyVehicles, setCompanyVehicles] = useState([10]);
  const [companyFuel, setCompanyFuel] = useState([1000]);
  const [manufacturing, setManufacturing] = useState([500]);
  const [companyResult, setCompanyResult] = useState(null);
  
  const [showInfo, setShowInfo] = useState(true);

  const calculateIndividualEmissions = () => {
    // Indian context calculations
    // House size impact: 0.002 tons CO₂ per sq ft per month
    const houseSizeEmission = houseSize[0] * 0.002;
    
    // Electricity: 0.82 kg CO₂/kWh (Indian grid average)
    const electricityEmission = electricity[0] * 0.82;
    
    // Vehicle emissions based on type and quantity
    let vehicleEmission = 0;
    if (vehicleType === "bike") {
      // Bike: fuel consumption * bike quantity * emission factor
      vehicleEmission = fuelConsumption[0] * bikeQuantity[0] * 2.3;
    } else if (vehicleType === "car") {
      // Car: fuel consumption * car quantity * emission factor
      vehicleEmission = fuelConsumption[0] * carQuantity[0] * 2.4;
    } else if (vehicleType === "both") {
      // Both: calculate separately and add
      const bikeEmission = (fuelConsumption[0] * 0.4) * bikeQuantity[0] * 2.3; // 40% for bikes
      const carEmission = (fuelConsumption[0] * 0.6) * carQuantity[0] * 2.4; // 60% for cars
      vehicleEmission = bikeEmission + carEmission;
    }
    
    // LPG: 3 kg CO₂ per cylinder
    const lpgEmission = lpgCylinders[0] * 3;
    
    const total = (houseSizeEmission + electricityEmission + vehicleEmission + lpgEmission) / 1000; // Convert to tons
    setIndividualResult(total);
  };

  const calculateCompanyEmissions = () => {
    // Office space: 0.005 tons CO₂ per sq ft per month
    const officeEmission = officeSpace[0] * 0.005;
    
    // Employee commute estimate: 0.2 tons CO₂ per employee per month
    const employeeEmission = employees[0] * 0.2;
    
    // Electricity: 0.82 kg CO₂/kWh
    const electricityEmission = companyElectricity[0] * 0.82;
    
    // Company vehicles: 150 kg CO₂ per vehicle per month
    const vehicleEmission = companyVehicles[0] * 150;
    
    // Fuel: 2.3 kg CO₂/liter
    const fuelEmission = companyFuel[0] * 2.3;
    
    // Manufacturing/Operations: 1.5 kg CO₂/unit
    const manufacturingEmission = manufacturing[0] * 1.5;
    
    const total = (officeEmission + employeeEmission + electricityEmission + vehicleEmission + fuelEmission + manufacturingEmission) / 1000;
    setCompanyResult(total);
  };

  const resetIndividual = () => {
    setHouseSize([1000]);
    setElectricity([300]);
    setVehicleType("none");
    setBikeQuantity([1]);
    setCarQuantity([1]);
    setFuelConsumption([50]);
    setLpgCylinders([2]);
    setIndividualResult(null);
  };

  const resetCompany = () => {
    setOfficeSpace([5000]);
    setEmployees([50]);
    setCompanyElectricity([5000]);
    setCompanyVehicles([10]);
    setCompanyFuel([1000]);
    setManufacturing([500]);
    setCompanyResult(null);
  };

  const individualCategories = [
    {
      name: "House Size",
      icon: Home,
      value: houseSize,
      setValue: setHouseSize,
      max: 10000,
      step: 100,
      unit: "sq ft",
      color: "from-blue-500 to-cyan-600",
      bgColor: "bg-blue-500/10",
      iconColor: "text-blue-600",
      factor: 0.002,
      description: "Average Indian home: 800-1200 sq ft",
    },
    {
      name: "Electricity Usage",
      icon: Zap,
      value: electricity,
      setValue: setElectricity,
      max: 2000,
      step: 10,
      unit: "kWh/month",
      color: "from-yellow-500 to-orange-600",
      bgColor: "bg-yellow-500/10",
      iconColor: "text-yellow-600",
      factor: 0.82,
      description: "Average household: 250-300 kWh/month",
    },
    {
      name: "Vehicle Type",
      icon: vehicleType === "none" ? Bike : vehicleType === "car" ? Car : vehicleType === "both" ? Car : Bike,
      value: vehicleType,
      setValue: setVehicleType,
      max: 3,
      step: 1,
      unit: "",
      color: "from-purple-500 to-indigo-600",
      bgColor: "bg-purple-500/10",
      iconColor: "text-purple-600",
      factor: 0,
      description: "0=None, 1=Bike, 2=Car, 3=Both",
      isVehicleType: true,
    },
    {
      name: "Monthly Fuel",
      icon: Car,
      value: fuelConsumption,
      setValue: setFuelConsumption,
      max: 500,
      step: 5,
      unit: "liters/month",
      color: "from-red-500 to-pink-600",
      bgColor: "bg-red-500/10",
      iconColor: "text-red-600",
      factor: 2.3,
      description: "Bike: 20-40L, Car: 60-100L per month",
    },
    {
      name: "LPG Cylinders",
      icon: Home,
      value: lpgCylinders,
      setValue: setLpgCylinders,
      max: 12,
      step: 1,
      unit: "cylinders/month",
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-green-500/10",
      iconColor: "text-green-600",
      factor: 3,
      description: "Average household: 2-3 cylinders/month",
    },
  ];

  const companyCategories = [
    {
      name: "Office Space",
      icon: Building2,
      value: officeSpace,
      setValue: setOfficeSpace,
      max: 100000,
      step: 1000,
      unit: "sq ft",
      color: "from-blue-500 to-cyan-600",
      bgColor: "bg-blue-500/10",
      iconColor: "text-blue-600",
      factor: 0.005,
      description: "Total office/facility area",
    },
    {
      name: "Employees",
      icon: Users,
      value: employees,
      setValue: setEmployees,
      max: 10000,
      step: 10,
      unit: "employees",
      color: "from-purple-500 to-indigo-600",
      bgColor: "bg-purple-500/10",
      iconColor: "text-purple-600",
      factor: 0.2,
      description: "Total workforce commute emissions",
    },
    {
      name: "Electricity Usage",
      icon: Zap,
      value: companyElectricity,
      setValue: setCompanyElectricity,
      max: 100000,
      step: 500,
      unit: "kWh/month",
      color: "from-yellow-500 to-orange-600",
      bgColor: "bg-yellow-500/10",
      iconColor: "text-yellow-600",
      factor: 0.82,
      description: "Monthly electricity consumption",
    },
    {
      name: "Company Vehicles",
      icon: Car,
      value: companyVehicles,
      setValue: setCompanyVehicles,
      max: 1000,
      step: 5,
      unit: "vehicles",
      color: "from-indigo-500 to-blue-600",
      bgColor: "bg-indigo-500/10",
      iconColor: "text-indigo-600",
      factor: 150,
      description: "Fleet vehicles for operations",
    },
    {
      name: "Fuel Consumption",
      icon: Car,
      value: companyFuel,
      setValue: setCompanyFuel,
      max: 50000,
      step: 100,
      unit: "liters/month",
      color: "from-red-500 to-pink-600",
      bgColor: "bg-red-500/10",
      iconColor: "text-red-600",
      factor: 2.3,
      description: "Total fleet fuel usage",
    },
    {
      name: "Manufacturing/Operations",
      icon: Building2,
      value: manufacturing,
      setValue: setManufacturing,
      max: 50000,
      step: 100,
      unit: "units/month",
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-green-500/10",
      iconColor: "text-green-600",
      factor: 1.5,
      description: "Production & operational activities",
    },
  ];

  const getVehicleTypeLabel = (value) => {
    const types = ["None", "Bike", "Car", "Both"];
    return types[value] || "None";
  };

  const getEmissionLevel = (value) => {
    if (activeTab === "individual") {
      if (value < 1) return { text: "Low", color: "text-primary", bgColor: "bg-primary/10" };
      if (value < 3) return { text: "Moderate", color: "text-warning", bgColor: "bg-warning/10" };
      return { text: "High", color: "text-destructive", bgColor: "bg-destructive/10" };
    } else {
      if (value < 10) return { text: "Low", color: "text-primary", bgColor: "bg-primary/10" };
      if (value < 50) return { text: "Moderate", color: "text-warning", bgColor: "bg-warning/10" };
      return { text: "High", color: "text-destructive", bgColor: "bg-destructive/10" };
    }
  };

  const getTotalPreview = () => {
    const houseSizeEmission = houseSize[0] * 0.002;
    const electricityEmission = electricity[0] * 0.82;
    
    let vehicleEmission = 0;
    if (vehicleType === "bike") {
      vehicleEmission = fuelConsumption[0] * bikeQuantity[0] * 2.3;
    } else if (vehicleType === "car") {
      vehicleEmission = fuelConsumption[0] * carQuantity[0] * 2.4;
    } else if (vehicleType === "both") {
      const bikeEmission = (fuelConsumption[0] * 0.4) * bikeQuantity[0] * 2.3;
      const carEmission = (fuelConsumption[0] * 0.6) * carQuantity[0] * 2.4;
      vehicleEmission = bikeEmission + carEmission;
    }
    
    const lpgEmission = lpgCylinders[0] * 3;
    
    return (houseSizeEmission + electricityEmission + vehicleEmission + lpgEmission) / 1000;
  };

  const getTotalPreviewCompany = () => {
    const officeEmission = officeSpace[0] * 0.005;
    const employeeEmission = employees[0] * 0.2;
    const electricityEmission = companyElectricity[0] * 0.82;
    const vehicleEmission = companyVehicles[0] * 150;
    const fuelEmission = companyFuel[0] * 2.3;
    const manufacturingEmission = manufacturing[0] * 1.5;
    
    return (officeEmission + employeeEmission + electricityEmission + vehicleEmission + fuelEmission + manufacturingEmission) / 1000;
  };

  // Indian Carbon Credit Providers
  const indianCarbonProviders = [
    {
      name: "India Carbon Exchange (ICX)",
      location: "Gujarat, India",
      description: "First carbon trading platform in India under NSE",
      phone: "+91-22-2659-8100",
      email: "info@carbonexchangeindia.com",
      website: "carbonexchangeindia.com",
      type: "Exchange",
    },
    {
      name: "Climate Connect Digital",
      location: "Mumbai, Maharashtra",
      description: "Digital marketplace for carbon credits & offsets",
      phone: "+91-22-4097-6000",
      email: "contact@climateconnect.in",
      website: "climateconnect.in",
      type: "Marketplace",
    },
    {
      name: "Carbon Masters India",
      location: "Bangalore, Karnataka",
      description: "Carbon offset projects & consultancy services",
      phone: "+91-80-4112-5000",
      email: "info@carbonmastersindia.com",
      website: "carbonmastersindia.com",
      type: "Provider",
    },
    {
      name: "Grow-Trees.com",
      location: "Mumbai, Maharashtra",
      description: "Tree plantation & carbon offset programs",
      phone: "+91-22-2281-1071",
      email: "support@grow-trees.com",
      website: "grow-trees.com",
      type: "Offset Projects",
    },
    {
      name: "MyClimate India",
      location: "New Delhi",
      description: "Carbon offset solutions for businesses",
      phone: "+91-11-4060-3000",
      email: "india@myclimate.org",
      website: "myclimate.org/india",
      type: "Provider",
    },
    {
      name: "Earthood",
      location: "Pune, Maharashtra",
      description: "Sustainability & carbon management platform",
      phone: "+91-20-4853-2000",
      email: "hello@earthood.in",
      website: "earthood.in",
      type: "Platform",
    },
  ];

  return (
    <div className="space-y-4 lg:space-y-6 max-w-5xl mx-auto pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-1">Carbon Footprint Calculator</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Adjust sliders to calculate your monthly carbon emissions
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={activeTab === "individual" ? resetIndividual : resetCompany}
          className="gap-2 w-full sm:w-auto"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
      </motion.div>

      {/* Live Preview Card */}
      <AnimatePresence>
        {!individualResult && !companyResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-4 border-primary/20 bg-gradient-to-br from-primary/5 to-emerald-500/5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-1">
                    Estimated Monthly Emissions
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-bold">
                      {activeTab === "individual" ? getTotalPreview().toFixed(2) : getTotalPreviewCompany().toFixed(2)}
                    </span>
                    <span className="text-sm text-muted-foreground">tons CO₂</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <CalcIcon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Calculator Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="p-4 lg:p-8 border-border/50 bg-card/50 backdrop-blur-sm">
          <div className="space-y-6 lg:space-y-8">
            <Tabs defaultValue={activeTab} onValueChange={setActiveTab}>
              <TabsList className="w-full">
                <TabsTrigger value="individual">Individual</TabsTrigger>
                <TabsTrigger value="company">Company</TabsTrigger>
              </TabsList>
              <TabsContent value="individual">
                {individualCategories.filter(cat => cat.name !== "Vehicle Type").map((category, index) => {
                  const emission = category.value[0] * category.factor;
                  return (
                    <motion.div
                      key={category.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                      className="space-y-3 lg:space-y-4 mb-6"
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div
                            className={`w-10 h-10 lg:w-12 lg:h-12 rounded-lg lg:rounded-xl ${category.bgColor} flex items-center justify-center flex-shrink-0`}
                          >
                            <category.icon className={`w-5 h-5 lg:w-6 lg:h-6 ${category.iconColor}`} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-semibold text-sm sm:text-base truncate">{category.name}</h3>
                            <p className="text-xs sm:text-sm text-muted-foreground truncate">
                              {category.description}
                            </p>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="text-xl sm:text-2xl font-bold">{category.value[0]}</div>
                          <div className="text-xs text-muted-foreground whitespace-nowrap">
                            {category.unit.split("/")[0]}
                          </div>
                        </div>
                      </div>

                      {/* Slider */}
                      <div className="space-y-2">
                        <Slider
                          value={category.value}
                          onValueChange={category.setValue}
                          max={category.max}
                          step={category.step}
                          className="cursor-pointer"
                        />
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-muted-foreground">0</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-primary">
                              {emission.toFixed(1)} tons CO₂
                            </span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">
                              Max: {category.max}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Custom Vehicle Type Section */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="space-y-4 mb-6 p-4 rounded-lg bg-purple-500/5 border border-purple-500/20"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg lg:rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                      <Car className="w-5 h-5 lg:w-6 lg:h-6 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm sm:text-base">Vehicle Selection</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Select your vehicle type and quantity
                      </p>
                    </div>
                  </div>

                  {/* Vehicle Type Buttons */}
                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant={vehicleType === "none" ? "default" : "outline"}
                      onClick={() => setVehicleType("none")}
                      className="flex-1 transition-all duration-300"
                    >
                      None
                    </Button>
                    <Button
                      type="button"
                      variant={vehicleType === "bike" ? "default" : "outline"}
                      onClick={() => setVehicleType("bike")}
                      className="flex-1 gap-2 transition-all duration-300"
                    >
                      <Bike className="w-4 h-4" />
                      Bike
                    </Button>
                    <Button
                      type="button"
                      variant={vehicleType === "car" ? "default" : "outline"}
                      onClick={() => setVehicleType("car")}
                      className="flex-1 gap-2 transition-all duration-300"
                    >
                      <Car className="w-4 h-4" />
                      Car
                    </Button>
                    <Button
                      type="button"
                      variant={vehicleType === "both" ? "default" : "outline"}
                      onClick={() => setVehicleType("both")}
                      className="flex-1 transition-all duration-300"
                    >
                      Both
                    </Button>
                  </div>

                  {/* Bike Quantity Slider */}
                  <AnimatePresence>
                    {(vehicleType === "bike" || vehicleType === "both") && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Bike className="w-4 h-4 text-purple-600" />
                            <span className="text-sm font-medium">Number of Bikes</span>
                          </div>
                          <span className="text-xl font-bold">{bikeQuantity[0]}</span>
                        </div>
                        <Slider
                          value={bikeQuantity}
                          onValueChange={setBikeQuantity}
                          max={10}
                          step={1}
                          className="cursor-pointer"
                        />
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-muted-foreground">1 bike</span>
                          <span className="text-xs text-muted-foreground">10 bikes</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Car Quantity Slider */}
                  <AnimatePresence>
                    {(vehicleType === "car" || vehicleType === "both") && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Car className="w-4 h-4 text-purple-600" />
                            <span className="text-sm font-medium">Number of Cars</span>
                          </div>
                          <span className="text-xl font-bold">{carQuantity[0]}</span>
                        </div>
                        <Slider
                          value={carQuantity}
                          onValueChange={setCarQuantity}
                          max={10}
                          step={1}
                          className="cursor-pointer"
                        />
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-muted-foreground">1 car</span>
                          <span className="text-xs text-muted-foreground">10 cars</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </TabsContent>
              <TabsContent value="company">
                {companyCategories.map((category, index) => {
                  const emission = category.value[0] * category.factor;
                  return (
                    <motion.div
                      key={category.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                      className="space-y-3 lg:space-y-4"
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div
                            className={`w-10 h-10 lg:w-12 lg:h-12 rounded-lg lg:rounded-xl ${category.bgColor} flex items-center justify-center flex-shrink-0`}
                          >
                            <category.icon className={`w-5 h-5 lg:w-6 lg:h-6 ${category.iconColor}`} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-semibold text-sm sm:text-base truncate">{category.name}</h3>
                            <p className="text-xs sm:text-sm text-muted-foreground truncate">
                              {category.description}
                            </p>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="text-xl sm:text-2xl font-bold">{category.value[0]}</div>
                          <div className="text-xs text-muted-foreground whitespace-nowrap">
                            {category.unit.split("/")[0]}
                          </div>
                        </div>
                      </div>

                      {/* Slider */}
                      <div className="space-y-2">
                        <Slider
                          value={category.value}
                          onValueChange={category.setValue}
                          max={category.max}
                          step={category.step}
                          className="cursor-pointer"
                        />
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-muted-foreground">0</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-primary">
                              {emission.toFixed(1)} tons CO₂
                            </span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">
                              Max: {category.max}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </TabsContent>
            </Tabs>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-6 lg:mt-8 pt-6 lg:pt-8 border-t border-border"
          >
            <Button
              onClick={activeTab === "individual" ? calculateIndividualEmissions : calculateCompanyEmissions}
              className="w-full h-11 lg:h-12 bg-primary hover:bg-primary/90 text-sm lg:text-base"
            >
              <CalcIcon className="w-5 h-5 mr-2" />
              Calculate Total Emissions
            </Button>
          </motion.div>
        </Card>
      </motion.div>

      {/* Result Card */}
      <AnimatePresence>
        {(individualResult !== null || companyResult !== null) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="p-6 lg:p-8 border-border/50 bg-gradient-to-br from-primary/5 via-transparent to-emerald-500/5">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 lg:w-16 lg:h-16 bg-primary/10 rounded-2xl mb-4">
                  <CalcIcon className="w-7 h-7 lg:w-8 lg:h-8 text-primary" />
                </div>

                <h3 className="text-base lg:text-lg font-semibold mb-2">
                  Total Monthly Emissions
                </h3>

                <div className="flex items-baseline justify-center gap-2 mb-4">
                  <span className="text-4xl sm:text-5xl font-bold">{activeTab === "individual" ? individualResult.toFixed(2) : companyResult.toFixed(2)}</span>
                  <span className="text-lg sm:text-xl text-muted-foreground">tons CO₂</span>
                </div>

                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
                    getEmissionLevel(activeTab === "individual" ? individualResult : companyResult).bgColor
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      getEmissionLevel(activeTab === "individual" ? individualResult : companyResult).color === "text-primary"
                        ? "bg-primary"
                        : getEmissionLevel(activeTab === "individual" ? individualResult : companyResult).color === "text-warning"
                        ? "bg-warning"
                        : "bg-destructive"
                    }`}
                  />
                  <span className={`text-sm font-medium ${getEmissionLevel(activeTab === "individual" ? individualResult : companyResult).color}`}>
                    {getEmissionLevel(activeTab === "individual" ? individualResult : companyResult).text} Impact
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-border">
                  <div className="p-4 rounded-lg bg-card/50">
                    <div className="text-xs sm:text-sm text-muted-foreground mb-1">
                      Annual Emissions
                    </div>
                    <div className="text-xl sm:text-2xl font-bold">
                      {(activeTab === "individual" ? individualResult : companyResult) * 12} tons
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-card/50">
                    <div className="text-xs sm:text-sm text-muted-foreground mb-1">
                      Trees to Offset
                    </div>
                    <div className="text-xl sm:text-2xl font-bold">
                      {Math.ceil((activeTab === "individual" ? individualResult : companyResult) * 50)} trees
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-card/50">
                    <div className="text-xs sm:text-sm text-muted-foreground mb-1">
                      Credits Needed
                    </div>
                    <div className="text-xl sm:text-2xl font-bold">
                      {Math.ceil((activeTab === "individual" ? individualResult : companyResult) - 1000 > 0 ? (activeTab === "individual" ? individualResult : companyResult) - 1000 : 0) / 5} credits
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                  <Button
                    onClick={activeTab === "individual" ? resetIndividual : resetCompany}
                    variant="outline"
                    className="flex-1"
                  >
                    Calculate Again
                  </Button>
                  <Button className="flex-1 bg-primary" onClick={() => setShowCreditOptions(true)}>
                    View Credit Options
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Credit Options Dialog */}
      <Dialog open={showCreditOptions} onOpenChange={setShowCreditOptions}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Carbon Credit Options</DialogTitle>
            <DialogDescription>
              Explore Indian carbon credit providers to offset your emissions.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {indianCarbonProviders.map((provider) => (
              <Card key={provider.name} className="p-4 lg:p-6 border-border/50 bg-card/50 backdrop-blur-sm">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <ExternalLink className="w-5 h-5 text-primary flex-shrink-0" />
                    <h3 className="font-semibold text-sm sm:text-base">{provider.name}</h3>
                  </div>
                  <button
                    onClick={() => setShowCreditOptions(false)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <p>
                    • <strong>Location:</strong> {provider.location}
                  </p>
                  <p>
                    • <strong>Description:</strong> {provider.description}
                  </p>
                  <p>
                    • <strong>Type:</strong> {provider.type}
                  </p>
                  <p>
                    • <strong>Contact:</strong> 
                    <Phone className="w-4 h-4 inline-block mr-1" /> {provider.phone} | 
                    <Mail className="w-4 h-4 inline-block mr-1" /> {provider.email}
                  </p>
                  <p>
                    • <strong>Website:</strong> 
                    <ExternalLink className="w-4 h-4 inline-block mr-1" /> {provider.website}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Info Card */}
      <AnimatePresence>
        {showInfo && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card className="p-4 lg:p-6 border-border/50 bg-card/50 backdrop-blur-sm">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-2">
                  <Info className="w-5 h-5 text-primary flex-shrink-0" />
                  <h3 className="font-semibold text-sm sm:text-base">Calculation Methodology</h3>
                </div>
                <button
                  onClick={() => setShowInfo(false)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  ×
                </button>
              </div>
              <div className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <p>
                  • <strong>Electricity:</strong> Based on average grid emission factors
                  (0.82 kg CO₂/kWh)
                </p>
                <p>
                  • <strong>Fuel:</strong> Includes gasoline, diesel, and natural gas
                  consumption (2.3 kg CO₂/liter)
                </p>
                <p>
                  • <strong>Travel:</strong> Air and ground transportation emissions
                  (0.4 kg CO₂/km)
                </p>
                <p>
                  • <strong>Industrial:</strong> Manufacturing and operational emissions
                  (1.8 kg CO₂/unit)
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}