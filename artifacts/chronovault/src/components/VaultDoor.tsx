import { motion } from 'framer-motion';

interface VaultDoorProps {
  status: 'locked' | 'opening' | 'open';
  accentColor: string;
}

export function VaultDoor({ status, accentColor }: VaultDoorProps) {
  const isOpeningOrOpen = status !== 'locked';

  return (
    <div className="relative w-64 h-64 md:w-96 md:h-96 mx-auto perspective-[2000px]">
      <motion.div
        className="w-full h-full rounded-full absolute inset-0 z-0"
        style={{
          boxShadow: `0 0 100px ${isOpeningOrOpen ? accentColor : 'transparent'}`,
          transition: 'box-shadow 1s ease-in-out'
        }}
      />
      
      {/* Outer Frame */}
      <div className="absolute inset-0 rounded-full border-[20px] border-black bg-[#111] shadow-[inset_0_0_50px_#000,0_20px_50px_rgba(0,0,0,0.8)] flex items-center justify-center z-10">
        
        {/* Bolts */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-6 h-6 rounded-full border-2 border-[#333] flex items-center justify-center bg-[#222]"
            style={{
              transform: `rotate(${i * 45}deg) translateY(-145px) md:translateY(-175px)`
            }}
          >
            <motion.div
              animate={status === 'locked' ? { backgroundColor: '#f59e0b', boxShadow: '0 0 10px #f59e0b' } : { backgroundColor: '#10b981', boxShadow: '0 0 15px #10b981' }}
              transition={{ delay: isOpeningOrOpen ? i * 0.1 : 0 }}
              className="w-2 h-2 rounded-full"
            />
          </div>
        ))}

        {/* Warning Light */}
        <div className="absolute top-0 transform -translate-y-[110%] w-16 h-8 bg-black border-2 border-[#333] rounded-t-lg flex items-center justify-center z-20">
          <motion.div 
            animate={status === 'locked' ? { opacity: [0.2, 1, 0.2] } : { opacity: 0 }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-10 h-4 bg-destructive rounded-full"
            style={{ boxShadow: '0 0 20px hsl(var(--destructive))' }}
          />
        </div>

        {/* Inner Door */}
        <motion.div
          animate={
            status === 'opening' ? { rotateY: -105, scale: 0.95 } :
            status === 'open' ? { rotateY: -105, scale: 0.95 } :
            { rotateY: 0, scale: 1 }
          }
          transition={{ duration: 1.5, delay: status === 'opening' ? 0.8 : 0, ease: [0.4, 0, 0.2, 1] }}
          style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
          className="w-[90%] h-[90%] rounded-full bg-[#1a1a1a] border-[12px] border-[#222] shadow-[inset_0_0_30px_#000] relative flex items-center justify-center overflow-hidden z-20"
        >
          {/* Inner decorative ring */}
          <div className="absolute inset-4 rounded-full border border-[#333] flex items-center justify-center pointer-events-none">
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-[2px] h-2 bg-[#444]"
                style={{
                  transform: `rotate(${i * 15}deg) translateY(-110px) md:translateY(-130px)`
                }}
              />
            ))}
          </div>
          
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-[#333] bg-[#111] flex items-center justify-center relative shadow-[0_0_30px_#000]">
            
            {/* Center scanner */}
            <motion.div 
              animate={status === 'locked' ? { opacity: 0.5 } : { opacity: 1, backgroundColor: accentColor }}
              className="absolute w-12 h-12 rounded-full border-2 border-[#444] z-0"
              style={{ boxShadow: isOpeningOrOpen ? `0 0 20px ${accentColor}` : 'none' }}
            />

            {/* Handle */}
            <motion.div
              animate={status === 'opening' || status === 'open' ? { rotate: -90 } : { rotate: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full h-full relative flex items-center justify-center z-10"
            >
              <div className="w-full h-8 bg-gradient-to-b from-[#444] to-[#222] absolute rounded-md shadow-[0_5px_10px_#000]" />
              <div className="h-full w-8 bg-gradient-to-r from-[#444] to-[#222] absolute rounded-md shadow-[5px_0_10px_#000]" />
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#555] to-[#111] border-4 border-[#222] shadow-lg z-20" />
            </motion.div>
          </div>
        </motion.div>

        {/* Inside Vault Light (Bleeds out when door opens) */}
        <motion.div 
          animate={status === 'opening' || status === 'open' ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute inset-0 rounded-full z-10 pointer-events-none"
          style={{ 
            background: `radial-gradient(circle at center, ${accentColor} 0%, transparent 60%)`,
            filter: 'blur(30px)',
            mixBlendMode: 'screen'
          }}
        />

      </div>
    </div>
  );
}
