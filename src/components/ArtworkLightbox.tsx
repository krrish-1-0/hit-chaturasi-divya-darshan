import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export interface LightboxAsset {
  src: string;
  alt: string;
  caption?: string;
  subcaption?: string;
}

interface ArtworkLightboxProps {
  asset: LightboxAsset | null;
  onClose: () => void;
}

export function ArtworkLightbox({ asset, onClose }: ArtworkLightboxProps) {
  return (
    <AnimatePresence>
      {asset && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={asset.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0d0b09]/92 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close artwork viewer"
            className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#f4efe6]/20 bg-[#1d1815]/80 text-[#f4efe6] transition-colors hover:border-[#c89b3c]/60 hover:text-[#c89b3c]"
          >
            <X className="h-4.5 w-4.5" strokeWidth={1.6} />
          </button>

          <motion.figure
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full max-w-4xl flex-col items-center"
          >
            <div className="border border-[#f4efe6]/18 bg-[#1a1613] p-2 shadow-2xl sm:p-3">
              <img
                src={asset.src}
                alt={asset.alt}
                className="max-h-[78vh] w-auto max-w-full object-contain"
              />
            </div>

            {(asset.caption || asset.subcaption) && (
              <figcaption className="mt-4 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 text-center">
                {asset.caption && (
                  <span className="font-editorial text-base italic text-[#f4efe6]/90">
                    {asset.caption}
                  </span>
                )}
                {asset.subcaption && (
                  <span className="font-ui text-[0.7rem] uppercase tracking-[0.16em] text-[#c89b3c]">
                    {asset.subcaption}
                  </span>
                )}
              </figcaption>
            )}
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
