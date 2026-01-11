"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { NewOptimizerModal } from "@/components/optimizers/new-optimizer-modal";

export default function OptimizersPage() {
  const [isNewOptimizerOpen, setIsNewOptimizerOpen] = useState(false);
  const optimizers: any[] = []; // Mock for now

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Site Optimizer</h1>
          <p className="mt-1 text-sm text-gray-600">
            AI-powered SEO optimizer that analyzes websites, provides actionable recommendations,
            and tracks impact of improvements on organic traffic.
          </p>
        </div>
        <Button onClick={() => setIsNewOptimizerOpen(true)}>Create Optimizer</Button>
      </div>

      {optimizers.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="text-lg font-medium text-gray-900">No optimizers found</div>
          <p className="mt-2 text-sm text-gray-600">
            Create an optimizer to get started with site-level SEO analysis.
          </p>
          <div className="mt-6">
            <Button onClick={() => setIsNewOptimizerOpen(true)}>Create Optimizer</Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {optimizers.map((optimizer) => (
            <Card key={optimizer.id} className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{optimizer.domain}</div>
                  <div className="mt-1 text-sm text-gray-600">
                    Last analyzed: {optimizer.lastAnalyzed}
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  View Analysis
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <NewOptimizerModal
        open={isNewOptimizerOpen}
        onClose={() => setIsNewOptimizerOpen(false)}
      />
    </div>
  );
}
