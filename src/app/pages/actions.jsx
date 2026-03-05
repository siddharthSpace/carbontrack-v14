import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Target,
  TreePine,
  Sun,
  Car,
  Lightbulb,
  Plus,
  Trash2,
  TrendingUp,
  Info,
  X,
} from "lucide-react";
import { Card } from "../components/ui/card.jsx";
import { Button } from "../components/ui/button.jsx";
import { Input } from "../components/ui/input.jsx";
import { Label } from "../components/ui/label.jsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select.jsx";

export function Actions() {
  const [selectedAction, setSelectedAction] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [showForm, setShowForm] = useState(false);
  const [actions, setActions] = useState([
    {
      id: 1,
      type: "tree",
      name: "Trees Planted",
      quantity: 500,
      offset: 10,
      icon: TreePine,
      color: "text-green-600",
      bgColor: "bg-green-500/10",
    },
    {
      id: 2,
      type: "solar",
      name: "Solar Panels Installed",
      quantity: 20,
      offset: 60,
      icon: Sun,
      color: "text-yellow-600",
      bgColor: "bg-yellow-500/10",
    },
  ]);

  const actionTypes = [
    {
      value: "tree",
      label: "Plant Trees",
      offset: 0.02,
      unit: "trees",
      icon: TreePine,
      color: "text-green-600",
      bgColor: "bg-green-500/10",
      description: "Each tree absorbs ~0.02 tons CO₂ annually",
    },
    {
      value: "solar",
      label: "Install Solar Panels",
      offset: 3,
      unit: "panels",
      icon: Sun,
      color: "text-yellow-600",
      bgColor: "bg-yellow-500/10",
      description: "Each panel offsets ~3 tons CO₂ per year",
    },
    {
      value: "ev",
      label: "Electric Vehicle Fleet",
      offset: 4.6,
      unit: "vehicles",
      icon: Car,
      color: "text-blue-600",
      bgColor: "bg-blue-500/10",
      description: "Each EV reduces ~4.6 tons CO₂ annually",
    },
    {
      value: "led",
      label: "LED Lighting Upgrade",
      offset: 0.5,
      unit: "fixtures",
      icon: Lightbulb,
      color: "text-purple-600",
      bgColor: "bg-purple-500/10",
      description: "Each fixture saves ~0.5 tons CO₂ per year",
    },
  ];

  const handleAddAction = (e) => {
    e.preventDefault();
    if (!selectedAction || !quantity) return;

    const actionType = actionTypes.find((a) => a.value === selectedAction);
    if (!actionType) return;

    const quantityNum = parseInt(quantity);
    const offset = quantityNum * actionType.offset;

    const newAction = {
      id: Date.now(),
      type: actionType.value,
      name: actionType.label,
      quantity: quantityNum,
      offset: offset,
      icon: actionType.icon,
      color: actionType.color,
      bgColor: actionType.bgColor,
    };

    setActions([...actions, newAction]);
    setSelectedAction("");
    setQuantity("1");
    setShowForm(false);
  };

  const handleRemoveAction = (id) => {
    setActions(actions.filter((action) => action.id !== id));
  };

  const totalOffset = actions.reduce((sum, action) => sum + action.offset, 0);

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
          <h1 className="text-2xl sm:text-3xl font-bold mb-1">Sustainability Action Tracker</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Track and measure the impact of your initiatives
          </p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          size="sm"
          className="gap-2 bg-primary w-full sm:w-auto"
        >
          {showForm ? (
            <>
              <X className="w-4 h-4" />
              Cancel
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              Add Action
            </>
          )}
        </Button>
      </motion.div>

      {/* Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="p-4 lg:p-8 border-border/50 bg-gradient-to-br from-primary/5 via-transparent to-emerald-500/5">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-6">
            <div className="w-14 h-14 lg:w-20 lg:h-20 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Target className="w-7 h-7 lg:w-10 lg:h-10 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base lg:text-lg font-semibold mb-1">Total Carbon Offset</h3>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
                  {totalOffset.toFixed(1)}
                </span>
                <span className="text-base sm:text-lg text-muted-foreground">tons CO₂/month</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {actions.length} active {actions.length === 1 ? 'action' : 'actions'} reducing your carbon footprint
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mt-6 pt-6 border-t border-border/50">
            <div className="p-3 rounded-lg bg-card/50">
              <div className="text-xs sm:text-sm text-muted-foreground mb-1">
                Monthly Impact
              </div>
              <div className="text-lg sm:text-xl font-semibold">
                {totalOffset.toFixed(1)}t
              </div>
            </div>
            <div className="p-3 rounded-lg bg-card/50">
              <div className="text-xs sm:text-sm text-muted-foreground mb-1">
                Annual Impact
              </div>
              <div className="text-lg sm:text-xl font-semibold">
                {(totalOffset * 12).toFixed(0)}t
              </div>
            </div>
            <div className="p-3 rounded-lg bg-card/50">
              <div className="text-xs sm:text-sm text-muted-foreground mb-1">
                Tree Equivalent
              </div>
              <div className="text-lg sm:text-xl font-semibold">
                {Math.ceil(totalOffset * 50)}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-card/50">
              <div className="text-xs sm:text-sm text-muted-foreground mb-1">
                Progress
              </div>
              <div className="flex items-center gap-1 text-primary">
                <TrendingUp className="w-4 h-4" />
                <span className="text-lg sm:text-xl font-semibold">+24%</span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Add Action Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-4 lg:p-6 border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
              <div className="flex items-center gap-2 mb-4">
                <Plus className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-sm sm:text-base">Add New Sustainability Action</h3>
              </div>

              <form onSubmit={handleAddAction} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="action-type" className="text-sm">Action Type</Label>
                    <Select value={selectedAction} onValueChange={setSelectedAction}>
                      <SelectTrigger id="action-type" className="h-11">
                        <SelectValue placeholder="Select action type" />
                      </SelectTrigger>
                      <SelectContent>
                        {actionTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            <div className="flex items-center gap-2">
                              <type.icon className="w-4 h-4" />
                              <span>{type.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {selectedAction && (
                      <p className="text-xs text-muted-foreground flex items-start gap-1">
                        <Info className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        {actionTypes.find(t => t.value === selectedAction)?.description}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quantity" className="text-sm">Quantity</Label>
                    <Input
                      id="quantity"
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="Enter quantity"
                      className="h-11"
                      min="1"
                      required
                    />
                    {selectedAction && quantity && (
                      <p className="text-xs text-primary font-medium">
                        Estimated offset: {(parseInt(quantity) * (actionTypes.find(t => t.value === selectedAction)?.offset || 0)).toFixed(2)} tons CO₂/month
                      </p>
                    )}
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={!selectedAction}
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Add to Tracker
                </Button>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="space-y-4"
      >
        <h3 className="font-semibold text-sm sm:text-base px-1">Active Actions ({actions.length})</h3>

        {actions.length === 0 ? (
          <Card className="p-8 lg:p-12 text-center border-border/50 bg-card/50 backdrop-blur-sm border-dashed">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-muted/50 rounded-2xl mb-4">
              <Target className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-base mb-2">No Actions Yet</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Start tracking your sustainability initiatives to measure your environmental impact
            </p>
            <Button
              onClick={() => setShowForm(true)}
              className="bg-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Action
            </Button>
          </Card>
        ) : (
          <div className="grid gap-3 lg:gap-4">
            <AnimatePresence>
              {actions.map((action, index) => (
                <motion.div
                  key={action.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="p-4 lg:p-6 border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 group">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 lg:w-14 lg:h-14 rounded-xl ${action.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0`}
                      >
                        <action.icon className={`w-6 h-6 lg:w-7 lg:h-7 ${action.color}`} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm sm:text-base mb-1 truncate">{action.name}</h4>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <span className="font-medium text-foreground">{action.quantity}</span>
                            <span>units</span>
                          </span>
                          <span className="hidden sm:inline">•</span>
                          <span className="text-primary font-semibold">
                            {action.offset.toFixed(2)} tons CO₂/month
                          </span>
                          <span className="hidden sm:inline">•</span>
                          <span className="text-xs">
                            {(action.offset * 12).toFixed(1)}t/year
                          </span>
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveAction(action.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10 flex-shrink-0"
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>

      {/* Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="p-4 lg:p-6 border-border/50 bg-card/50 backdrop-blur-sm">
          <h3 className="font-semibold text-sm sm:text-base mb-3 flex items-center gap-2">
            <Info className="w-4 h-4 text-primary" />
            Offset Calculation Reference
          </h3>
          <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-muted-foreground">
            {actionTypes.map((type) => (
              <div key={type.value} className="flex items-start gap-2 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                <type.icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${type.color}`} />
                <div>
                  <div className="font-medium text-foreground">{type.label}</div>
                  <div>{type.description}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
