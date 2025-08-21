import RegisterFlow from "@/components/auth/register-flow";
import AnimatedBackground from "@/components/auth/animated-background";
import Image from "next/image";

function RegisterPageContent() {
  return (
    <div className="bg-[#19191C] flex items-center justify-center">
      <div
        className="grid lg:grid-cols-2 grid-cols-1 w-screen h-screen"
        style={{ padding: "clamp(1rem, 2.5vw, 2rem)" }}
      >
        {/* Left Panel */}
        <div
          className="w-full flex items-center justify-center"
          style={{ padding: "clamp(1rem, 2.5vw, 2rem)" }}
        >
          <div
            className="w-full h-full flex flex-col items-center justify-between"
            style={{ maxWidth: "clamp(20rem, 25vw, 28rem)" }}
          >
            <div
              className="w-full flex flex-col items-center justify-center"
              style={{ gap: "clamp(1rem, 2.5vh, 2rem)" }}
            >
              <Image
                src="/Vector.svg"
                alt="Vector"
                height={64}
                width={64}
                style={{
                  width: "clamp(3rem, 4.2vw, 5rem)",
                  height: "clamp(3rem, 4.2vw, 5rem)",
                }}
              />
              <h1 className="text-center">
                <p
                  className="text-white font-bold"
                  style={{ fontSize: "clamp(1.5rem, 2.1vw, 2.25rem)" }}
                >
                  Axicov
                </p>
              </h1>
              <p
                className="subheading text-center"
                style={{
                  fontSize: "clamp(0.875rem, 1vw, 1.125rem)",
                  maxWidth: "21.5rem",
                }}
              >
                Sign a message to proceed as a developer
              </p>
              <RegisterFlow />
            </div>
          </div>
        </div>
        {/* Right Panel with Animated Elements */}
        <div
          className="relative w-full hidden lg:block overflow-hidden rounded-xl"
          style={{ maxWidth: "clamp(40rem, 50vw, 48rem)" }}
        >
          <AnimatedBackground />
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return <RegisterPageContent />;
}
