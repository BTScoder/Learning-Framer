import { useState, useEffect, useRef } from "react"
import { motion, useInView, useAnimation } from "framer-motion"
type RevealProps = {
    "children": React.ReactNode,

}

function Reveal({ children }: RevealProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })
    const mainControls = useAnimation()
    const slideControls = useAnimation()
    useEffect(() => {
        if (isInView) {
            // Fire animation
            mainControls.start("visible")
            slideControls.start("visible")
        }
    }, [isInView])
    const CardVariants = {
        hidden: {
            opacity: 0,
            y: 50
        },
        visible: {
            opacity: 1,
            y: 0
        }
    }

    const SlideVariants = {
        hidden: {
            left: 0
        },
        visible: {
            left: "100%"
        }
    }
    return (
        <div
            ref={ref}
            className="relative"
        >

            <motion.div
                variants={CardVariants}
                initial="hidden"
                animate={mainControls}
                transition={{
                    duration: 0.5,
                    delay: 0.25
                }}
            >
                {children}
            </motion.div>

            <motion.div
                variants={SlideVariants}
                initial="hidden"
                animate={slideControls}
                transition={{
                    duration: 0.5,
                    ease: "easeIn"
                }}
                className="absolute inset-0 bg-green-400 z-20"

            >
            </motion.div>
        </div>
    )
}

export default Reveal