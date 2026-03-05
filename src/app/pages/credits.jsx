import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, AlertCircle, CheckCircle2, TrendingUp, HelpCircle, DollarSign, ExternalLink, MapPin, Phone, Mail, X } from "lucide-react";
import { Card } from "../components/ui/card.jsx";
import { Input } from "../components/ui/input.jsx";
import { Label } from "../components/ui/label.jsx";
import { Button } from "../components/ui/button.jsx";
import { Alert, AlertDescription } from "../components/ui/alert.jsx";
import { Progress } from "../components/ui/progress.jsx";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../components/ui/dialog.jsx";
import { Badge } from "../components/ui/badge.jsx";

export function Credits() {
  const [emissions, setEmissions] = useState("1247");
  const [calculated, setCalculated] = useState(false);
  const [showProviders, setShowProviders] = useState(false);

  const freeThreshold = 1000; // tons
  const emissionsValue = parseFloat(emissions) || 0;
  const excessEmissions = Math.max(0, emissionsValue - freeThreshold);
  const creditsRequired = Math.ceil(excessEmissions / 5); // 1 credit per 5 tons
  const isOverLimit = emissionsValue > freeThreshold;
  const thresholdProgress = Math.min((emissionsValue / freeThreshold) * 100, 100);

  const handleCalculate = (e) => {
    e.preventDefault();
    setCalculated(true);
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
      badge: "Verified",
      color: "bg-blue-500/10 border-blue-500/20",
    },
    {
      name: "Climate Connect Digital",
      location: "Mumbai, Maharashtra",
      description: "Digital marketplace for carbon credits & offsets",
      phone: "+91-22-4097-6000",
      email: "contact@climateconnect.in",
      website: "climateconnect.in",
      type: "Marketplace",
      badge: "Trusted",
      color: "bg-green-500/10 border-green-500/20",
    },
    {
      name: "Carbon Masters India",
      location: "Bangalore, Karnataka",
      description: "Carbon offset projects & consultancy services",
      phone: "+91-80-4112-5000",
      email: "info@carbonmastersindia.com",
      website: "carbonmastersindia.com",
      type: "Provider",
      badge: "Verified",
      color: "bg-purple-500/10 border-purple-500/20",
    },
    {
      name: "Grow-Trees.com",
      location: "Mumbai, Maharashtra",
      description: "Tree plantation & carbon offset programs",
      phone: "+91-22-2281-1071",
      email: "support@grow-trees.com",
      website: "grow-trees.com",
      type: "Offset Projects",
      badge: "Popular",
      color: "bg-emerald-500/10 border-emerald-500/20",
    },
    {
      name: "MyClimate India",
      location: "New Delhi",
      description: "Carbon offset solutions for businesses",
      phone: "+91-11-4060-3000",
      email: "india@myclimate.org",
      website: "myclimate.org/india",
      type: "Provider",
      badge: "Trusted",
      color: "bg-orange-500/10 border-orange-500/20",
    },
    {
      name: "Earthood",
      location: "Pune, Maharashtra",
      description: "Sustainability & carbon management platform",
      phone: "+91-20-4853-2000",
      email: "hello@earthood.in",
      website: "earthood.in",
      type: "Platform",
      badge: "Verified",
      color: "bg-cyan-500/10 border-cyan-500/20",
    },
  ];

  return (
    <div className="space-y-4 lg:space-y-6 max-w-4xl mx-auto pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold mb-1">Carbon Credit Estimator</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Calculate required carbon credits based on your emissions
        </p>
      </motion.div>

      {/* Input Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="p-6 lg:p-8 border-border/50 bg-card/50 backdrop-blur-sm">
          <form onSubmit={handleCalculate} className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="emissions" className="text-sm sm:text-base flex items-center gap-2">
                Total Monthly Emissions
                <div className="relative group">
                  <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                  <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block w-64 p-2 bg-popover text-xs text-popover-foreground rounded-lg shadow-lg border z-10">
                    Enter your total monthly carbon emissions in tons CO₂. Use the Calculator tool to determine this value.
                  </div>
                </div>
              </Label>
              <div className="relative">
                <Input
                  id="emissions"
                  type="number"
                  value={emissions}
                  onChange={(e) => setEmissions(e.target.value)}
                  placeholder="Enter emissions in tons"
                  className="h-12 sm:h-14 pr-28 text-base sm:text-lg font-semibold"
                  required
                  min="0"
                  step="0.01"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">
                  tons CO₂
                </div>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary"></span>
                Tip: Use the Calculator to determine your emissions
              </p>
            </div>

            <Button
              type="submit"
              className="w-full h-11 sm:h-12 bg-primary hover:bg-primary/90 text-sm sm:text-base"
            >
              <Award className="w-5 h-5 mr-2" />
              Calculate Credits Required
            </Button>
          </form>
        </Card>
      </motion.div>

      {/* Threshold Visual */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="p-4 lg:p-6 border-border/50 bg-gradient-to-br from-primary/5 to-emerald-500/5">
          <div className="flex items-start gap-3 lg:gap-4 mb-4">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 lg:w-6 lg:h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm sm:text-base mb-2">Compliance Threshold</h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-3">
                The first <strong className="text-foreground">{freeThreshold} tons CO₂</strong> per month are complimentary. Credits required for excess emissions.
              </p>
              
              {emissionsValue > 0 && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Your emissions</span>
                    <span className="font-semibold">{emissionsValue.toFixed(0)} / {freeThreshold} tons</span>
                  </div>
                  <Progress value={thresholdProgress} className="h-2" />
                </div>
              )}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-border/50">
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <Award className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-muted-foreground">1 Credit = 5 tons CO₂</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <DollarSign className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-muted-foreground">$15 USD per credit</span>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {calculated && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:space-y-6"
          >
            {/* Summary Card */}
            <Card className="p-6 lg:p-8 border-border/50 bg-card/50 backdrop-blur-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
                <div className="text-center sm:text-left p-4 rounded-lg bg-muted/30">
                  <div className="text-xs sm:text-sm text-muted-foreground mb-1">
                    Total Emissions
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold">{emissionsValue}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">tons CO₂</div>
                </div>

                <div className="text-center sm:text-left p-4 rounded-lg bg-primary/5">
                  <div className="text-xs sm:text-sm text-muted-foreground mb-1">
                    Free Allowance
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-primary">
                    {freeThreshold}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground">tons CO₂</div>
                </div>

                <div className={`text-center sm:text-left p-4 rounded-lg ${isOverLimit ? 'bg-destructive/5' : 'bg-primary/5'}`}>
                  <div className="text-xs sm:text-sm text-muted-foreground mb-1">
                    Excess Emissions
                  </div>
                  <div className={`text-2xl sm:text-3xl font-bold ${isOverLimit ? 'text-destructive' : 'text-primary'}`}>
                    {excessEmissions}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground">tons CO₂</div>
                </div>
              </div>

              <div className="pt-6 lg:pt-8 border-t border-border text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 lg:w-16 lg:h-16 bg-primary/10 rounded-2xl mb-4">
                  <Award className="w-7 h-7 lg:w-8 lg:h-8 text-primary" />
                </div>

                <h3 className="text-base lg:text-lg font-semibold mb-2">Credits Required</h3>
                <div className="flex items-baseline justify-center gap-2 mb-4">
                  <span className="text-4xl sm:text-5xl font-bold">{creditsRequired}</span>
                  <span className="text-lg sm:text-xl text-muted-foreground">credits</span>
                </div>

                {creditsRequired > 0 && (
                  <div className="inline-flex flex-col sm:flex-row items-center gap-2 text-sm text-muted-foreground mb-6">
                    <span>Estimated cost:</span>
                    <span className="text-2xl font-bold text-foreground">
                      ${(creditsRequired * 15).toLocaleString()}
                    </span>
                    <span className="text-xs">(@$15 per credit)</span>
                  </div>
                )}
              </div>
            </Card>

            {/* Status Alert */}
            {isOverLimit ? (
              <Alert className="border-destructive/50 bg-destructive/5">
                <AlertCircle className="h-5 w-5 text-destructive" />
                <AlertDescription className="ml-2 text-sm">
                  <strong className="text-destructive">Above Threshold:</strong> Your
                  emissions exceed the free allowance by {excessEmissions.toFixed(1)}{" "}
                  tons CO₂. Purchase {creditsRequired} carbon credits to maintain
                  compliance and offset your environmental impact.
                </AlertDescription>
              </Alert>
            ) : (
              <Alert className="border-primary/50 bg-primary/5">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <AlertDescription className="ml-2 text-sm">
                  <strong className="text-primary">Within Threshold:</strong> Your
                  emissions are within the complimentary allowance. No carbon credits
                  required at this time. Continue monitoring your emissions to maintain
                  compliance.
                </AlertDescription>
              </Alert>
            )}

            {/* Action Buttons */}
            {creditsRequired > 0 && (
              <Card className="p-4 lg:p-6 border-border/50 bg-gradient-to-br from-primary/5 via-transparent to-emerald-500/5">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm sm:text-base mb-1">Want to Buy Credits?</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Explore trusted Indian providers to offset your carbon emissions
                    </p>
                  </div>
                  <div className="flex gap-2 w-full lg:w-auto">
                    <Button 
                      onClick={() => setShowProviders(true)}
                      className="flex-1 lg:flex-none bg-primary hover:bg-primary/90"
                    >
                      <Award className="w-4 h-4 mr-2" />
                      View Providers
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Carbon Credit Providers Modal */}
      <Dialog open={showProviders} onOpenChange={setShowProviders}>
        <DialogContent className="sm:max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl sm:text-2xl font-bold">Carbon Credit Providers in India</DialogTitle>
            <DialogDescription className="text-sm sm:text-base">
              Explore verified Indian carbon credit providers to offset your emissions and achieve sustainability goals.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {indianCarbonProviders.map((provider, index) => (
              <motion.div
                key={provider.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card className={`p-4 border ${provider.color} hover:shadow-lg transition-all duration-300 h-full`}>
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm sm:text-base line-clamp-2">{provider.name}</h3>
                        <Badge variant="secondary" className="mt-1 text-xs">{provider.badge}</Badge>
                      </div>
                      <ExternalLink className="w-4 h-4 text-primary flex-shrink-0" />
                    </div>

                    {/* Type */}
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{provider.type}</span>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
                      {provider.description}
                    </p>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-xs">
                      <MapPin className="w-3 h-3 text-primary" />
                      <span className="text-muted-foreground">{provider.location}</span>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-1.5 pt-2 border-t border-border/50">
                      <div className="flex items-center gap-2 text-xs">
                        <Phone className="w-3 h-3 text-primary flex-shrink-0" />
                        <a href={`tel:${provider.phone}`} className="text-muted-foreground hover:text-primary transition-colors truncate">
                          {provider.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Mail className="w-3 h-3 text-primary flex-shrink-0" />
                        <a href={`mailto:${provider.email}`} className="text-muted-foreground hover:text-primary transition-colors truncate">
                          {provider.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <ExternalLink className="w-3 h-3 text-primary flex-shrink-0" />
                        <a 
                          href={`https://${provider.website}`} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-primary hover:underline truncate font-medium"
                        >
                          {provider.website}
                        </a>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              Contact any provider directly to discuss carbon credit purchase options and customized offset solutions.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="p-4 lg:p-6 border-border/50 bg-card/50 backdrop-blur-sm">
          <h3 className="font-semibold text-sm sm:text-base mb-3">About Carbon Credits</h3>
          <div className="space-y-2 text-xs sm:text-sm text-muted-foreground">
            <p>
              Carbon credits represent verified reductions or removals of
              greenhouse gas emissions from the atmosphere.
            </p>
            <p className="font-semibold text-foreground mt-3">How it works:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>1 credit offsets 5 tons of CO₂ equivalent emissions</li>
              <li>Credits fund renewable energy, reforestation, and clean technology projects</li>
              <li>Verified by international standards (Gold Standard, VCS, CDM)</li>
              <li>Helps achieve net-zero targets and ESG compliance requirements</li>
            </ul>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}