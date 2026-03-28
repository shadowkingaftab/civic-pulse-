import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DeploySuccess({ show, onClose, deployedCount, totalHours, estimatedImpact }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={e => e.stopPropagation()}
            className="bg-white rounded-3xl p-8 max-w-md w-full text-center relative overflow-hidden"
            style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.15)" }}
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#1E3A8A] via-[#0D9488] to-[#06B6D4]" />
            
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute top-4 right-4 rounded-full"
            >
              <X className="w-4 h-4" />
            </Button>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", damping: 15 }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0D9488] to-[#06B6D4] flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-10 h-10 text-white" />
            </motion.div>

            <h2 className="text-2xl font-bold text-foreground mb-2">Team Deployed! 🚀</h2>
            <p className="text-muted-foreground mb-6">
              Your strike team is now active and in the field.
            </p>

            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-[#1E3A8A]/5 rounded-xl p-3">
                <div className="text-2xl font-bold text-[#1E3A8A]">{deployedCount}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mt-1">Deployed</div>
              </div>
              <div className="bg-[#0D9488]/5 rounded-xl p-3">
                <div className="text-2xl font-bold text-[#0D9488]">{totalHours}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mt-1">Hours</div>
              </div>
              <div className="bg-[#F97316]/5 rounded-xl p-3">
                <div className="text-2xl font-bold text-[#F97316]">{estimatedImpact}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mt-1">People Helped</div>
              </div>
            </div>

            <Button
              onClick={onClose}
              className="w-full bg-gradient-to-r from-[#1E3A8A] to-[#0D9488] hover:from-[#1E3A8A]/90 hover:to-[#0D9488]/90 text-white h-11 rounded-xl font-semibold"
            >
              Back to Command Center
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}