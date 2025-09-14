import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedFeatures() {
  const containerRef = useRef(null);

  // Scene refs
  const headline1 = useRef(null);
  const mockup1 = useRef(null);

  const headline2 = useRef(null);
  const extensionsLogos = useRef(null);

  const headline3 = useRef(null);
  const tabsUI = useRef(null);

  const headline4 = useRef(null);
  const builtInUI = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });

      // ---------------------------
      // Scene 1: "The browser built to be yours"
      // ---------------------------
      tl.from(headline1.current, { opacity: 0, y: 50, duration: 1 })
        .from(mockup1.current, { opacity: 0, scale: 0.8, duration: 1 });

      // ---------------------------
      // Scene 2: "Extensions"
      // ---------------------------
      tl.to(headline1.current, { opacity: 0, y: -50, duration: 0.8 })
        .to(mockup1.current, { opacity: 0, duration: 0.8 }, "<") // fade out with headline
        .from(headline2.current, { opacity: 0, y: 50, duration: 1 })
        .from(
          extensionsLogos.current.children,
          {
            opacity: 0,
            y: 30,
            stagger: 0.2,
            duration: 0.6,
          },
          "-=0.5"
        );

      // ---------------------------
      // Scene 3: "Take control of your tabs"
      // ---------------------------
      tl.to([headline2.current, extensionsLogos.current.children], {
        opacity: 0,
        y: -40,
        duration: 0.8,
        stagger: 0.1,
      })
        .from(headline3.current, { opacity: 0, y: 50, duration: 1 })
        .from(
          tabsUI.current.children,
          {
            opacity: 0,
            y: 30,
            stagger: 0.2,
            duration: 0.6,
          },
          "-=0.5"
        );

      // ---------------------------
      // Scene 4: "Helpful features built-in"
      // ---------------------------
      tl.to([headline3.current, tabsUI.current.children], {
        opacity: 0,
        y: -40,
        duration: 0.8,
        stagger: 0.1,
      })
        .from(headline4.current, { opacity: 0, y: 50, duration: 1 })
        .from(
          builtInUI.current.children,
          {
            opacity: 0,
            y: 30,
            stagger: 0.2,
            duration: 0.6,
          },
          "-=0.5"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="animated-features" ref={containerRef}>
      {/* Scene 1 */}
      <h2 ref={headline1} className="scene-headline">
        The browser built to be yours
      </h2>
      <div ref={mockup1} className="mockup">
         Color Picker Mockup
      </div>

      {/* Scene 2 */}
      <h2 ref={headline2} className="scene-headline">
        Extensions
      </h2>
      <div ref={extensionsLogos} className="extensions-logos">
        <div> Google Translate</div>
        <div> Arts & Culture</div>
        <div> Docs Helper</div>
      </div>

      {/* Scene 3 */}
      <h2 ref={headline3} className="scene-headline">
        Take control of your tabs
      </h2>
      <div ref={tabsUI} className="tabs-ui">
        <div> Project Alpha</div>
        <div> Portfolio</div>
        <div> Notes</div>
      </div>

      {/* Scene 4 */}
      <h2 ref={headline4} className="scene-headline">
        Helpful features built-in
      </h2>
      <div ref={builtInUI} className="built-in-ui">
        <div> Password Manager</div>
        <div> Safety Check</div>
      </div>
    </section>
  );
}
