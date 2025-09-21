"use client";

import { createContext, useContext, ReactNode } from "react";
import { JsonTemplate } from "@/types/json-formatter";

interface JsonFormatterContextType {
  sampleTemplates: JsonTemplate[];
}

const JsonFormatterContext = createContext<
  JsonFormatterContextType | undefined
>(undefined);

const sampleTemplates: JsonTemplate[] = [
  {
    name: "Simple Object",
    description: "Basic JSON object with simple key-value pairs",
    data: `{
  "name": "John Doe",
  "age": 30,
  "city": "New York",
  "isActive": true
}`,
  },
  {
    name: "Array of Objects",
    description: "JSON array containing multiple objects",
    data: `[
  {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "role": "developer"
  },
  {
    "id": 2,
    "name": "Bob Smith",
    "email": "bob@example.com",
    "role": "designer"
  }
]`,
  },
  {
    name: "Nested Structure",
    description: "Complex nested JSON with multiple levels",
    data: `{
  "user": {
    "profile": {
      "personal": {
        "firstName": "John",
        "lastName": "Doe",
        "age": 30
      },
      "contact": {
        "email": "john.doe@example.com",
        "phone": "+1-555-123-4567",
        "address": {
          "street": "123 Main St",
          "city": "New York",
          "state": "NY",
          "zipCode": "10001"
        }
      }
    },
    "preferences": {
      "theme": "dark",
      "notifications": true,
      "language": "en-US"
    }
  },
  "posts": [
    {
      "id": 1,
      "title": "Getting Started with JSON",
      "content": "JSON is a lightweight data format...",
      "tags": ["json", "tutorial", "basics"],
      "publishedAt": "2023-09-15T10:30:00Z"
    },
    {
      "id": 2,
      "title": "Advanced JSON Techniques",
      "content": "Learn advanced JSON manipulation...",
      "tags": ["json", "advanced", "programming"],
      "publishedAt": "2023-09-20T14:45:00Z"
    }
  ]
}`,
  },
  {
    name: "API Response",
    description: "Typical REST API response structure",
    data: `{
  "status": "success",
  "statusCode": 200,
  "data": {
    "users": [
      {
        "id": 1,
        "username": "john_doe",
        "email": "john@example.com",
        "profile": {
          "firstName": "John",
          "lastName": "Doe",
          "avatar": "https://example.com/avatars/john.jpg"
        },
        "createdAt": "2023-01-15T10:30:00Z",
        "lastLoginAt": "2023-09-20T08:15:30Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 100,
      "totalPages": 10,
      "hasNext": true,
      "hasPrev": false
    }
  },
  "meta": {
    "timestamp": "2023-09-20T15:45:30Z",
    "version": "1.2.0",
    "requestId": "req_abc123def456"
  }
}`,
  },
  {
    name: "Configuration File",
    description: "Application configuration in JSON format",
    data: `{
  "app": {
    "name": "MyApplication",
    "version": "2.1.0",
    "environment": "production",
    "debug": false
  },
  "database": {
    "host": "localhost",
    "port": 5432,
    "name": "myapp_db",
    "ssl": false,
    "poolSize": 10,
    "timeout": 30000
  },
  "redis": {
    "host": "localhost",
    "port": 6379,
    "password": null,
    "db": 0
  },
  "logging": {
    "level": "info",
    "file": "/var/log/app.log",
    "maxSize": "10MB",
    "maxFiles": 5,
    "compress": true
  },
  "features": {
    "authentication": true,
    "caching": true,
    "analytics": false,
    "rateLimit": {
      "enabled": true,
      "maxRequests": 1000,
      "windowMs": 900000
    }
  },
  "integrations": {
    "stripe": {
      "enabled": true,
      "publishableKey": "pk_test_...",
      "webhookSecret": "whsec_..."
    },
    "sendgrid": {
      "enabled": true,
      "apiKey": "SG...."
    }
  }
}`,
  },
];

export function JsonFormatterProvider({ children }: { children: ReactNode }) {
  const value = {
    sampleTemplates,
  };

  return (
    <JsonFormatterContext.Provider value={value}>
      {children}
    </JsonFormatterContext.Provider>
  );
}

export function useJsonFormatterContext() {
  const context = useContext(JsonFormatterContext);
  if (context === undefined) {
    throw new Error(
      "useJsonFormatterContext must be used within a JsonFormatterProvider"
    );
  }
  return context;
}

// File location: components/json-formatter/JsonFormatterProvider.tsx
