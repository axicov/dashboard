import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tag } from "lucide-react";
import { ModelType } from "@/types/model";

interface ReleasesSectionProps {
  model: ModelType;
}

export function ReleasesSection({ model }: ReleasesSectionProps) {
  // Generate model-specific release information
  const modelReleases = [
    {
      version: model.snapshotId || `v${model.id}.0.0`,
      description: `Latest release for ${model.name}`,
      subtitle: "Current version",
      features: [
        {
          highlight: "Enhanced Performance",
          subtext: `Optimized for ${model.costPerExecution} cost per execution`,
        },
        {
          highlight: "Environment Configuration",
          subtext: `${
            model.environmentVars && Object.keys(model.environmentVars).length
          } environment variables configured`,
        },
        {
          highlight: "Parameter Support",
          subtext: `${
            model.params &&
            Object.keys(JSON.parse(model.params as string)).length
          } parameters available`,
        },
        {
          highlight: "Port Configuration",
          subtext: `Running on port ${model.port}`,
        },
      ],
    },
  ];

  return (
    <Card className="p-4 flex-1 bg-card gap-4">
      <div className="flex items-center gap-3">
        <div className="text-xl font-bold">RELEASES</div>
        {/* <Badge
          variant="secondary"
          className="text-xs bg-[#818B981F] rounded-xl pt-1"
        >
          {modelReleases.length}
        </Badge> */}
      </div>
      {/* Releases List */}
      <div className="flex flex-col gap-4">
        {/* {modelReleases.map((release, index) => (
          <section
            key={index}
            className="p-4 bg-card flex flex-col gap-5 rounded-xl font-inter border"
          >
            <div>
              <div className="flex gap-2 items-center py-2">
                <Tag className="w-4 h-4 text-[#FF3E6E]" />
                <span className="text-xl font-bold font-poppins">
                  {release.version}
                </span>
                <Badge
                  variant="default"
                  className="text-xs bg-transparent text-[#FF3E6E] border-[#FF3E6E] rounded-xl pt-1"
                >
                  {model.ready ? "Ready" : "In Development"}
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm">
                {release.description}. Total runs: {model.runs}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <p className="font-extrabold">Features:</p>
              <ul className="gap-1 text-sm list-disc pl-4">
                {release.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>
                    <strong className="text-foreground font-bold">
                      {feature.highlight}
                    </strong>{" "}
                    -{" "}
                    <span className="text-secondary font-semibold">
                      {feature.subtext}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))} */}

        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <p className="text-2xl font-bold text-muted-foreground mb-2">
              Coming Very Soon
            </p>
            <p className="text-sm text-muted-foreground/70">
              Release information will be available here
            </p>
          </div>
        </div>
        
      </div>
    </Card>
  );
}
