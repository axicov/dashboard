import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Link } from "lucide-react";
import { ModelType } from "@/types/model";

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
        {model.tags.split(',').map((tag: string, index) => (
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
            dangerouslySetInnerHTML={{ __html: model.readme.replace(/\n/g, '<br/>') }}
          />
        </div>
        
        {/* Environment Variables Section */}
        {Object.keys(model.environmentVars).length > 0 && (
          <section>
            <h3 className="text-lg font-semibold mb-3">Environment Variables</h3>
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
        {Object.keys(model.params).length > 0 && (
          <section>
            <h3 className="text-lg font-semibold mb-3">Parameters</h3>
            <ul className="space-y-2 text-muted-foreground">
              {Object.entries(model.params).map(([key, value]) => (
                <li key={key} className="flex items-start gap-2">
                  <span className="text-foreground font-mono">{key}</span>
                  <span className="text-gray-500">:</span>
                  <span className="text-sm">{JSON.stringify(value)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Configuration Details */}
        <section>
          <h3 className="text-lg font-semibold mb-3">Configuration Details</h3>
          <ul className="space-y-1">
            <li className="text-muted-foreground">
              <span className="text-foreground font-mono">Port:</span> {model.port}
            </li>
            <li className="text-muted-foreground">
              <span className="text-foreground font-mono">Cost per execution:</span> ${model.costPerExecution}
            </li>
            <li className="text-muted-foreground">
              <span className="text-foreground font-mono">Status:</span> {model.ready ? 'Ready' : 'Not Ready'}
            </li>
          </ul>
        </section>
      </div>
    </Card>
  );
}
