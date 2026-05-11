import { motion } from 'framer-motion';

interface VaultDoorProps {
  status: 'locked' | 'opening' | 'open';
  accentColor: string;
}

export function VaultDoor({ status, accentColor }: VaultDoorProps) {
  const isOpeningOrOpen = status !== 'locked';

  return (
    <div className="relative w-64 h-64 md:w-96 md:h-96 mx-auto perspective-1000">
      <motion.div
        className="w-full h-full rounded-full absolute inset-0"
        style={{
          boxShadow: `0 0 50px ${isOpeningOrOpen ? accentColor : 'transparent'}`,
          transition: 'box-shadow 1s ease-in-out'
        }}
      />
      
      {/* Outer Frame */}
      <div className="absolute inset-0 rounded-full border-[16px] border-card-border bg-background shadow-2xl flex items-center justify-center">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-4 h-4 bg-muted-foreground rounded-full"
            style={{
              transform: `rotate(${i * 45}deg) translateY(-140px) md:translateY(-170px)`
            }}
          />
        ))}

        {/* Warning Light */}
        <div className="absolute top-0 transform -translate-y-1/2 w-12 h-6 bg-card-border rounded-t-lg flex items-center justify-center">
          <motion.div 
            animate={status === 'locked' ? { opacity: [0.5, 1, 0.5] } : { opacity: 0 }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-8 h-3 bg-destructive rounded-full"
            style={{ boxShadow: '0 0 10px hsl(var(--destructive))' }}
          />
        </div>

        {/* Inner Door */}
        <motion.div
          animate={
            status === 'opening' ? { rotateY: -110, scale: 0.95 } :
            status === 'open' ? { rotateY: -110, scale: 0.95 } :
            { rotateY: 0, scale: 1 }
          }
          transition={{ duration: 1.5, ease: "easeInOut" }}
          style={{ transformOrigin: "left center" }}
          className="w-[90%] h-[90%] rounded-full bg-card border-8 border-card-border shadow-inner relative flex items-center justify-center overflow-hidden z-10"
        >
          {/* Inner details */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent to-black/50" />
          
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-muted-foreground/30 flex items-center justify-center">
            {/* Handle */}
            <motion.div
              animate={status === 'opening' || status === 'open' ? { rotate: -90 } : { rotate: 0 }}
              transition={{ duration: 0.5, ease: "easeIn" }}
              className="w-full h-8 bg-gradient-to-r from-muted to-muted-foreground relative flex items-center justify-center"
            >
              <div className="w-12 h-12 rounded-full bg-card-border z-20 absolute" />
              <div className="w-8 h-24 bg-gradient-to-b from-muted to-muted-foreground absolute" />
            </motion.div>
          </div>
        </motion.div>

        {/* Inside Vault Light */}
        <motion.div 
          animate={status === 'opening' || status === 'open' ? { opacity: 1, scale: 1.2 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute inset-0 rounded-full z-0 flex items-center justify-center"
          style={{ 
            background: `radial-gradient(circle at center, ${accentColor} 0%, transparent 70%)`,
            filter: 'blur(20px)'
          }}
        />
      </div>
    </div>
  );
}
