import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Link } from "lucide-react";
import { ModelType, Params } from "@/types/model";

interface ReadmeSectionProps {
  model: ModelType;
}

export function ReadmeSection({ model }: ReadmeSectionProps) {
  return (
    <Card className="p-4 bg-card gap-4 flex-1">
      <div className="flex items-center gap-3">
        <Link className="w-4 h-4" />
        <span className="text-xl font-bold">README</span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {(model.tags as string[]).map((tag: string, index: number) => (
          <Badge
            key={index}
            variant="secondary"
            className="text-xs bg-[#3A2128] text-[#FF3E6E] rounded-xl pt-1 px-2"
          >
            {tag.trim()}
          </Badge>
        ))}
      </div>

      {/* Content - Display model's readme */}
      <div className="space-y-6">
        <div className="prose prose-invert max-w-none">
          <div
            className="text-muted-foreground whitespace-pre-wrap"
            dangerouslySetInnerHTML={{
              __html: model.readme.replace(/\n/g, "<br/>"),
            }}
          />
        </div>

        {/* Environment Variables Section */}
        {model.environmentVars &&
          Object.keys(model.environmentVars).length > 0 && (
            <section>
              <h3 className="text-lg font-semibold mb-3">
                Environment Variables
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                {Object.entries(model.environmentVars).map(([key]) => (
                  <li key={key} className="flex items-center gap-2">
                    <span className="text-red-400 font-mono">{key}</span>
                    <span className="text-gray-500">-</span>
                    <span className="text-xs text-gray-400">configured</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

        {/* Parameters Section */}
        {model.params && Object.keys(JSON.parse(model.params)).length > 0 && (
          <section>
            <h3 className="text-lg font-semibold mb-3">Agent Parameters</h3>
            <ul className="space-y-2 text-muted-foreground">
              {Object.entries(JSON.parse(model.params) as Params).map(
                ([key, value], idx: number) => (
                  <li key={idx} className="flex flex-col gap-1 break-all">
                    <p className="text-md font-semibold">
                      <span className="text-white">{key || ""} : </span>
                      <span className="font-medium">
                        {value?.description || ""}
                      </span>
                    </p>
                    <p className="text-sm break-words word-break break-all overflow-wrap-anywhere whitespace-pre-wrap max-w-full">
                      {/* {value ? JSON.stringify(value) : ""} */}
                    </p>
                  </li>
                )
              )}
            </ul>
          </section>
        )}

        {/* Configuration Details */}
        <section>
          <h3 className="text-lg font-semibold mb-3">Configuration Details</h3>
          <ul className="space-y-1">
            <li className="text-muted-foreground">
              <p className="text-foreground font-mono">Port:</p> {model.port}
            </li>
            <li className="text-muted-foreground">
              <p className="text-foreground font-mono">Cost per execution:</p> $
              {model.costPerExecution}
            </li>
            <li className="text-muted-foreground">
              <p className="text-foreground font-mono">Status:</p>{" "}
              {model.ready ? "Ready" : "Not Ready"}
            </li>
          </ul>
        </section>
      </div>
    </Card>
  );
}
