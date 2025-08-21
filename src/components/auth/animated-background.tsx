"use client";

import flowPhotoroom from "@/assets/flow-Photoroom 2.svg";
import cube from "@/assets/cube.svg";
import namelogo from "@/assets/namelogo.svg";
import Image from "next/image";
import HoverCard from "@/components/cards/hover-card";
import Vector from "@/assets/Vector (1).svg";
import Group from "@/assets/Group 5432.svg";

export default function AnimatedBackground() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Background with 20% opacity */}

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/overlay.jpg)", opacity: 0.6 }}
      ></div>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(155.26deg, rgba(188, 17, 59, 0.6) 1.81%, rgba(26, 25, 28, 0.3) 116.97%)",
        }}
      ></div>
      <div
        style={{
          backgroundImage: "url(/rightbg.svg)",
          // opacity: 0.2,
        }}
        className="absolute inset-0 bg-cover bg-center mix-blend-difference"
      />
      {/* <div className="absolute inset-0 bg-gradient-to-b from-blue-950 to-green-950/60 opacity-35"></div> */}
      <div className="flex items-center font-poppins justify-center absolute w-full h-full">
        <div
          className="rounded-full bg-gradient-to-b from-red-400 to-red-900"
          style={{
            height: "clamp(12rem, 12vh, 15rem)",
            width: "clamp(24rem, 23vw, 28rem)",
            filter: "blur(clamp(8rem, 5vw, 10rem))",
          }}
        ></div>
      </div>
      {/* Content container with full opacity */}
      <div className="relative w-full z-40 h-full">
        {/* SVG images */}
        <Image
          src={flowPhotoroom}
          alt="Flow Photoroom"
          className="absolute object-cover"
          style={{
            top: 0,
            right: 0,
            width: "clamp(6rem, 7vw, 8rem)",
            height: "auto",
          }}
        />
        <Image
          src={cube}
          alt="Cube"
          className="absolute object-cover"
          style={{
            top: "clamp(3rem, 5vh, 5rem)",
            left: 0,
            width: "clamp(16rem, 20vw, 20rem)",
            height: "auto",
          }}
        />
        <Image
          src={namelogo}
          alt="Name Logo"
          className="absolute object-cover"
          style={{
            bottom: "clamp(1rem, 1.5vh, 2rem)",
            right: "clamp(2rem, 2.5vw, 3rem)",
            width: "clamp(6rem, 7vw, 8rem)",
            height: "auto",
          }}
        />

        {/* Animated Elements */}

        {/* HoverCard with Text only */}
        <HoverCard
          className=""
          delayTimer={1}
          style={{
            top: "clamp(8rem, 10vh, 10rem)",
            left: "clamp(3rem, 5vw, 5rem)",
            width: "clamp(16rem, 20vw, 20rem)",
            padding: "clamp(2rem, 2.5vh, 2.5rem) clamp(0.8rem, 1vw, 1rem)",
            fontSize: "clamp(0.875rem, 1.15vw, 1.25rem)",
          }}
        >
          <div
            className="h-full font-poppins w-full flex flex-col justify-between text-white"
            style={{ gap: "clamp(1.5rem, 2vh, 2rem)" }}
          >
            <p>You don't use agents. You own them.</p>
            <p>Autonomous. On-chain. Under your control.</p>
          </div>
        </HoverCard>

        {/* HoverCard with folder icon*/}
        <HoverCard
          className=""
          delayTimer={3}
          style={{
            bottom: "clamp(4rem, 5vh, 5rem)",
            left: "clamp(3rem, 5vw, 5rem)",
            width: "clamp(14rem, 17.5vw, 17.5rem)",
            padding: "clamp(1rem, 1.25vh, 1.25rem)",
            paddingBottom: "clamp(0.2rem, 0.25vh, 0.25rem)",
            fontSize: "clamp(0.8rem, 1.1vw, 1.2rem)",
          }}
        >
          <div className="h-full font-poppins w-full flex flex-col justify-between text-white">
            <p style={{ width: "clamp(12rem, 15vw, 15rem)" }}>
              Upload your{" "}
              <span className="text-transparent bg-linear-to-r from-[#BC113B] to-white bg-clip-text">
                agent logic
              </span>{" "}
              or assets.
            </p>
          </div>
          <div className="flex justify-center">
            <div
              className="bg-[#2F181A40] rounded-full"
              style={{ padding: "clamp(1rem, 1.5vw, 1.5rem)" }}
            >
              <div
                className="bg-[#BC113B20] rounded-full"
                style={{ padding: "clamp(0.8rem, 1vw, 1rem)" }}
              >
                <Image
                  src={Vector}
                  alt="Vector"
                  className="h-auto object-cover"
                  style={{ width: "clamp(3.5rem, 5vw, 5rem)" }}
                />
              </div>
            </div>
          </div>
        </HoverCard>

        {/* Hovercard with AI icon */}
        <HoverCard
          className=""
          delayTimer={0}
          style={{
            top: "clamp(2rem, 2.5vh, 2.5rem)",
            left: "clamp(18rem, 22.5vw, 22.5rem)",
            width: "clamp(14rem, 17.5vw, 17.5rem)",
            padding: "clamp(1rem, 1.25vh, 1.25rem)",
            paddingBottom: 0,
            fontSize: "clamp(0.75rem, 1vw, 1.125rem)",
          }}
        >
          <div className="h-full font-poppins w-full flex flex-col justify-between text-white">
            <p>
              Turn logic into a{" "}
              <span className="text-transparent bg-linear-to-r from-[#BC113B] to-white bg-clip-text">
                living agent.
              </span>
            </p>
            <div className="flex justify-center">
              <div
                className="bg-[#2F181A40] rounded-full"
                style={{ padding: "clamp(1rem, 1.5vw, 1.5rem)" }}
              >
                <div
                  className="bg-[#BC113B20] rounded-full"
                  style={{ padding: "clamp(0.8rem, 1vw, 1rem)" }}
                >
                  <Image
                    src={Group}
                    alt="Group"
                    className="h-auto object-cover"
                    style={{ width: "clamp(3.5rem, 5vw, 5rem)" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </HoverCard>

        {/* HoverCard with code snippet */}
        <HoverCard
          className="flex flex-col"
          delayTimer={2}
          style={{
            top: "clamp(18rem, 22.5vh, 22.5rem)",
            right: "clamp(6rem, 7.5vw, 7.5rem)",
            width: "clamp(16rem, 20vw, 20rem)",
            padding:
              "clamp(1.2rem, 1.5vh, 1.5rem) clamp(1rem, 1.25vw, 1.25rem)",
            fontSize: "clamp(0.6rem, 0.7vw, 0.75rem)",
            gap: "clamp(0.4rem, 0.5vh, 0.5rem)",
          }}
        >
          <h1
            className="text-white font-poppins"
            style={{ fontSize: "clamp(0.875rem, 1.1vw, 1.2rem)" }}
          >
            Playground
          </h1>
          <div
            className="bg-gray-900/20 rounded-lg border border-white/20 font-mono flex flex-col"
            style={{
              padding: "clamp(0.4rem, 0.5vh, 0.5rem)",
              fontSize: "clamp(0.625rem, 0.8vw, 0.875rem)",
              gap: "clamp(0.4rem, 0.5vh, 0.5rem)",
            }}
          >
            <div className="text-[#AAA]">{"// MyAgent.ts"}</div>

            <div>
              <div className="text-white">
                <span className="text-[#4EAEFF]">{"type "}</span>
                <span className="text-[#DC315B]">AgentInput</span>
                {" = {"}
              </div>
              <div
                className="text-white"
                style={{ marginLeft: "clamp(0.4rem, 0.5vw, 0.5rem)" }}
              >
                {"userId: string;"}
              </div>
              <div
                className="text-white"
                style={{ marginLeft: "clamp(0.4rem, 0.5vw, 0.5rem)" }}
              >
                {"prompt: string;"}
              </div>
              <div
                className="text-white"
                style={{ marginLeft: "clamp(0.4rem, 0.5vw, 0.5rem)" }}
              >
                {"context?: string;"}
              </div>
              <div className="text-white">{"};"}</div>
            </div>

            <div>
              <div className="text-white">
                <span className="text-[#4EAEFF]">{"type "}</span>
                <span className="text-[#FFBE5C]">AgentOutput</span>
                {" = {"}
              </div>
              <div
                className="text-white"
                style={{ marginLeft: "clamp(0.4rem, 0.5vw, 0.5rem)" }}
              >
                {"resut: string;"}
              </div>
              <div
                className="text-white"
                style={{ marginLeft: "clamp(0.4rem, 0.5vw, 0.5rem)" }}
              >
                {"confidence: string;"}
              </div>
              <div
                className="text-white"
                style={{ marginLeft: "clamp(0.4rem, 0.5vw, 0.5rem)" }}
              >
                {"log?: string;"}
              </div>
              <div className="text-white">{"};"}</div>
            </div>
          </div>
        </HoverCard>
      </div>
    </div>
  );
}
