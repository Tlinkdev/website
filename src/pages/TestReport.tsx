import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CheckCircle, XCircle, FileText, Play } from "lucide-react";
import { generateTestReportPDF } from "@/lib/generatePdf";

const TestReport = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<any>(null);

  // Simulation des résultats pour la démonstration
  // En production, cela lirait le fichier public/test-results.json généré par vitest
  const mockResults = {
    numTotalTests: 5,
    numPassedTests: 5,
    numFailedTests: 0,
    testResults: [
      {
        name: "src/tests/unit/Button.test.tsx",
        assertionResults: [
          { title: "renders correctly with text", status: "passed" },
          { title: "applies variant classes", status: "passed" }
        ]
      },
      {
        name: "src/tests/integration/Navigation.test.tsx",
        assertionResults: [
          { title: "renders the main logo", status: "passed" },
          { title: "contains the Support link", status: "passed" },
          { title: "contains the Contact link", status: "passed" }
        ]
      }
    ]
  };

  const runTests = () => {
    setIsRunning(true);
    // On simule un délai d'exécution
    setTimeout(() => {
      setResults(mockResults);
      setIsRunning(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Rapport de Tests</h1>
              <p className="text-slate-600">Unitaires & Intégration</p>
            </div>
            <div className="flex gap-4">
              <Button 
                onClick={runTests} 
                disabled={isRunning}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isRunning ? "Tests en cours..." : "Lancer les tests"}
                {!isRunning && <Play className="ml-2 h-4 w-4" />}
              </Button>
              {results && (
                <Button 
                  onClick={() => generateTestReportPDF(results)}
                  variant="outline"
                  className="border-blue-200 text-blue-700 hover:bg-blue-50"
                >
                  Télécharger PDF
                  <FileText className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          {!results && !isRunning && (
            <Card className="border-dashed border-2 bg-white/50">
              <CardContent className="py-12 text-center">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="h-8 w-8 text-blue-500" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Prêt à tester</h3>
                <p className="text-slate-500 max-w-sm mx-auto">
                  Cliquez sur le bouton ci-dessus pour lancer la suite de tests unitaires et d'intégration de votre application.
                </p>
              </CardContent>
            </Card>
          )}

          {isRunning && (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="animate-pulse bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                  <div className="h-4 bg-slate-200 rounded w-1/4 mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-3 bg-slate-100 rounded w-3/4"></div>
                    <div className="h-3 bg-slate-100 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {results && (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <Card className="bg-white">
                  <CardContent className="pt-6">
                    <p className="text-sm text-slate-500 mb-1">Total</p>
                    <p className="text-2xl font-bold text-slate-900">{results.numTotalTests}</p>
                  </CardContent>
                </Card>
                <Card className="bg-white">
                  <CardContent className="pt-6">
                    <p className="text-sm text-green-500 mb-1">Réussis</p>
                    <p className="text-2xl font-bold text-green-600">{results.numPassedTests}</p>
                  </CardContent>
                </Card>
                <Card className="bg-white">
                  <CardContent className="pt-6">
                    <p className="text-sm text-red-500 mb-1">Échoués</p>
                    <p className="text-2xl font-bold text-red-600">{results.numFailedTests}</p>
                  </CardContent>
                </Card>
              </div>

              {results.testResults.map((suite: any, idx: number) => (
                <Card key={idx} className="bg-white overflow-hidden">
                  <CardHeader className="bg-slate-50/50 border-b border-slate-100">
                    <CardTitle className="text-md font-mono text-slate-700">
                      {suite.name.split('/').pop()}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-slate-100">
                      {suite.assertionResults.map((test: any, tIdx: number) => (
                        <div key={tIdx} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                          <div className="flex items-center gap-3">
                            {test.status === "passed" ? (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            ) : (
                              <XCircle className="h-5 w-5 text-red-500" />
                            )}
                            <span className="text-slate-700">{test.title}</span>
                          </div>
                          <span className={`text-xs font-bold uppercase px-2 py-1 rounded ${
                            test.status === "passed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                          }`}>
                            {test.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TestReport;
