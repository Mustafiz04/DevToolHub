// app/page.tsx

import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function HomePage() {
  const tools = [
    {
      name: "Code Diff Checker",
      description:
        "Compare code files with advanced algorithms, syntax highlighting, and multiple view modes",
      href: "/diff-checker",
      icon: "🔍",
      features: [
        "Multiple diff algorithms",
        "Syntax highlighting",
        "Export options",
        "Side-by-side & unified views",
      ],
      available: true,
    },
    {
      name: "JSON Formatter",
      description:
        "Format, validate and beautify JSON data with syntax highlighting and error detection",
      href: "/json-formatter",
      icon: "📄",
      features: ["JSON validation", "Pretty formatting", "Syntax highlighting"],
      available: true,
    },
    {
      name: "Base64 Encoder/Decoder",
      description:
        "Encode and decode Base64 strings with file support and batch processing",
      href: "/base64-tool",
      icon: "🔤",
      features: ["File support", "Batch processing", "Copy to clipboard"],
      available: true,
    },
    {
      name: "QR Code Generator",
      description:
        "Create QR codes from text or URLs with download and customization options",
      href: "/qr-generator",
      icon: "🔳",
      features: [
        "Generate QR codes",
        "Download PNG/SVG",
        "Error correction levels",
      ],
      available: true,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
          DevToolsHub
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
          Professional developer tools for modern development workflows. Built
          with Next.js 14, featuring advanced algorithms and beautiful
          interfaces.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
            Open Source
          </span>
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
            Privacy First
          </span>
          <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm">
            No Registration
          </span>
          <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 rounded-full text-sm">
            Fast & Reliable
          </span>
        </div>
      </div>

      {/* Tools Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {tools.map((tool, index) => (
          <div
            key={index}
            className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-all hover:shadow-xl ${
              tool.available ? "hover:-translate-y-1" : "opacity-60"
            }`}
          >
            <div className="p-6">
              <div className="text-4xl mb-4">{tool.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {tool.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {tool.description}
              </p>
              <ul className="space-y-1 mb-6">
                {tool.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-gray-500 dark:text-gray-400 flex items-center"
                  >
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              {tool.available ? (
                <Link href={tool.href}>
                  <Button className="w-full">Try Now</Button>
                </Link>
              ) : (
                <Button variant="secondary" disabled className="w-full">
                  Coming Soon
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Features Section */}
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Why Choose DevToolsHub?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl mb-4">⚡</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Lightning Fast
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Optimized algorithms for instant results
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-4">🎨</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Beautiful UI
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Modern design with dark mode support
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-4">🔒</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Secure
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              All processing happens in your browser
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-4">📱</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Responsive
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Works perfectly on all devices
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center">
        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-8 border border-primary-200 dark:border-primary-800">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to get started?
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Try our most popular tool - the Advanced Code Diff Checker
          </p>
          <Link href="/diff-checker">
            <Button size="lg">Start Comparing Code</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
