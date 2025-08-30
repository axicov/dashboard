import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Link } from "lucide-react";
import { ModelType, Params } from "@/types/model";
import ReactMarkdown from 'react-markdown';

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
      {/* <div className="space-y-6">
        <div className="prose prose-invert max-w-none">
          <div
            className="text-muted-foreground whitespace-pre-wrap"
            dangerouslySetInnerHTML={{
              __html: model.readme.replace(/\n/g, "<br/>"),
            }}
          />
        </div>
      </div> */}
      <div className="prose prose-invert max-w-none prose-headings:font-bold prose-h1:text-3xl prose-h1:mb-4 prose-h2:text-2xl prose-h2:mb-3 prose-h3:text-xl prose-h3:mb-2 prose-h4:text-lg prose-h4:mb-2 prose-p:text-sm prose-p:mb-3 prose-li:text-sm prose-code:bg-gray-800 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-pre:bg-gray-900 prose-pre:p-4 prose-pre:rounded-lg">
        <ReactMarkdown
          components={{
            h1: ({ children }) => <h1 className="text-2xl font-bold mb-4 text-white">{children}</h1>,
            h2: ({ children }) => <h2 className="text-xl font-bold mb-3 text-white border-b border-gray-700 pb-2">{children}</h2>,
            h3: ({ children }) => <h3 className="text-lg font-semibold mb-2 text-gray-200">{children}</h3>,
            h4: ({ children }) => <h4 className="font-semibold mb-2 text-gray-300">{children}</h4>,
            p: ({ children }) => <p className="text-sm text-gray-300 mb-3 leading-relaxed">{children}</p>,
            ul: ({ children }) => <ul className="list-disc ml-6 mb-3 text-sm text-gray-300">{children}</ul>,
            li: ({ children }) => <li className="mb-1">{children}</li>,
            code: ({ children, className }) => {
              if (className?.includes('language-')) {
                return <pre className="bg-gray-900/30 p-4 rounded-lg overflow-x-auto mb-4"><code className="text-green-400 text-sm">{children}</code></pre>
              }
              return <code className="bg-gray-800/30 px-2 py-1 rounded text-[#BE3B3B] text-sm">{children}</code>
            },
            strong: ({ children }) => <strong className="font-bold text-white">{children}</strong>,
            em: ({ children }) => <em className="italic text-gray-200">{children}</em>,
            hr: () => <hr className="border my-6" />
          }}
        >
          {/* Demo Readme
          {`
# AI Agent Documentation

## 🚀 Overview

This AI Agent is a sophisticated, production-ready solution designed to streamline complex workflows and automate intelligent decision-making processes. Built with cutting-edge machine learning algorithms and optimized for scalability, it represents the next generation of autonomous AI systems.

## ✨ Key Features

### 🧠 Advanced Intelligence
- **Natural Language Processing**: State-of-the-art language understanding and generation capabilities
- **Context Awareness**: Maintains conversation context across multiple interactions
- **Adaptive Learning**: Continuously improves performance based on user feedback and interaction patterns
- **Multi-modal Processing**: Handles text, images, and structured data seamlessly

### 🔧 Technical Capabilities
- **RESTful API Integration**: Easy integration with existing systems via standardized APIs
- **Real-time Processing**: Sub-second response times for most queries
- **Scalable Architecture**: Handles concurrent requests with load balancing
- **Error Handling**: Robust error recovery and graceful degradation

### 🛡️ Security & Compliance
- **Data Encryption**: End-to-end encryption for all data transmissions
- **Access Control**: Role-based permissions and authentication
- **Audit Logging**: Comprehensive logging for compliance and debugging
- **Privacy Protection**: GDPR and SOC 2 compliant data handling

## 📋 Use Cases

### Business Intelligence
Transform raw data into actionable insights through automated analysis and reporting. The agent can process large datasets, identify trends, and generate comprehensive reports that help drive strategic decisions.

### Customer Support Automation
Provide 24/7 customer support with human-like interactions. The agent handles common queries, escalates complex issues, and maintains customer satisfaction while reducing operational costs.

### Content Generation
Create high-quality content for marketing, documentation, and communication purposes. From blog posts to technical specifications, the agent maintains consistency and quality across all outputs.

### Process Automation
Streamline repetitive tasks and complex workflows. The agent can manage multi-step processes, coordinate between different systems, and ensure reliable execution of business-critical operations.

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or higher
- Docker (optional, for containerized deployment)
- API key for authentication
- Minimum 4GB RAM for optimal performance

### Quick Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/your-org/ai-agent.git

# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Start the agent
npm start
\`\`\`

### Configuration

The agent supports extensive configuration options:

\`\`\`json
{
  "agent": {
    "name": "Production Agent",
    "version": "2.1.0",
    "environment": "production",
    "maxConcurrency": 100,
    "responseTimeout": 30000
  },
  "ai": {
    "model": "gpt-4-turbo",
    "temperature": 0.7,
    "maxTokens": 4096
  }
}
\`\`\`

## 📊 Performance Metrics

- **Uptime**: 99.9% availability
- **Response Time**: Average 150ms
- **Accuracy**: 96.5% task completion rate
- **Throughput**: 1000+ requests per minute
- **Cost Efficiency**: 40% reduction in operational costs

## 🔗 API Reference

### Authentication
All API calls require authentication via Bearer token:

\`\`\`bash
curl -H "Authorization: Bearer YOUR_API_KEY" \\
     -H "Content-Type: application/json" \\
     https://api.yourdomain.com/agent/v1/
\`\`\`

### Core Endpoints

#### POST /agent/execute
Execute an agent task with specified parameters.

#### GET /agent/status
Retrieve current agent status and health metrics.

#### POST /agent/configure
Update agent configuration settings.

## 🔧 Advanced Configuration

### Environment Variables
- \`AGENT_PORT\`: Server port (default: 3000)
- \`AGENT_ENV\`: Environment mode (development/production)
- \`LOG_LEVEL\`: Logging verbosity (error/warn/info/debug)
- \`MAX_WORKERS\`: Maximum concurrent workers

### Custom Integrations
The agent supports custom plugins and integrations through a standardized interface. Develop custom modules to extend functionality:

\`\`\`javascript
class CustomIntegration {
  async execute(params) {
    // Your custom logic here
    return result;
  }
}
\`\`\`

## 📈 Monitoring & Analytics

Built-in monitoring provides real-time insights into agent performance:
- Request/response metrics
- Error rates and patterns
- Resource utilization
- User interaction analytics
- Performance bottleneck identification

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details on:
- Code standards and formatting
- Testing requirements
- Pull request process
- Community guidelines

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

Need help? We're here to assist:
- 📧 Email: support@yourdomain.com
- 💬 Discord: [Join our community](https://discord.gg/your-server)
- 📚 Documentation: [Full docs](https://docs.yourdomain.com)
- 🐛 Issues: [Report bugs](https://github.com/your-org/ai-agent/issues)

---

*Last updated: ${new Date().toLocaleDateString()}*`} */}
          {model.readme}
        </ReactMarkdown>
      </div>
    </Card>
  );
}
