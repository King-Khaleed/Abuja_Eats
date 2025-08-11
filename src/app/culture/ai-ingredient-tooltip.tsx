"use client";

import { useState } from "react";
import { getIngredientTooltip } from "@/ai/flows/ingredient-tooltip";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Lightbulb, AlertCircle } from "lucide-react";
import type { IngredientTooltipOutput } from "@/ai/flows/ingredient-tooltip";

interface AiIngredientTooltipProps {
  ingredientName: string;
}

export default function AiIngredientTooltip({ ingredientName }: AiIngredientTooltipProps) {
  const [data, setData] = useState<IngredientTooltipOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setIsLoading(true);
    setError(null);
    setData(null);
    try {
      const result = await getIngredientTooltip({ ingredientName });
      setData(result);
    } catch (e) {
      setError("Sorry, we couldn't fetch the details at this moment. Please try again later.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Button onClick={handleClick} disabled={isLoading} variant="outline" size="sm">
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Lightbulb className="mr-2 h-4 w-4" />
        )}
        Get AI-Powered Insights
      </Button>

      <div className="mt-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        {data && (
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-xl">Cultural Context</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{data.culturalContext}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-xl">Serving Suggestions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{data.servingSuggestions}</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
