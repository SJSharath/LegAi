import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Header } from '@/components/header';
import { ClaimSuggestion } from '@/components/claim-suggestion';
import { DocumentDrafting } from '@/components/document-drafting';
import { PriorArtSearch } from '@/components/prior-art-search';
import { Gavel, FileText, FileSearch } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col items-center gap-4 p-4 md:gap-8 md:p-8">
        <div className="w-full max-w-4xl">
          <h1 className="text-3xl font-bold tracking-tight text-center mb-2 font-headline">
            Your AI-Powered Legal Assistant
          </h1>
          <p className="text-muted-foreground text-center mb-8">
            Leverage generative AI for legal claim suggestions, document drafting, and prior art searches.
          </p>

          <Tabs defaultValue="claim-suggestion" className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-auto">
              <TabsTrigger value="claim-suggestion" className="py-2">
                <Gavel className="mr-2 h-4 w-4" />
                Claim Suggestion
              </TabsTrigger>
              <TabsTrigger value="document-drafting" className="py-2">
                <FileText className="mr-2 h-4 w-4" />
                Document Drafting
              </TabsTrigger>
              <TabsTrigger value="prior-art-search" className="py-2">
                <FileSearch className="mr-2 h-4 w-4" />
                Prior Art Search
              </TabsTrigger>
            </TabsList>
            <TabsContent value="claim-suggestion">
              <ClaimSuggestion />
            </TabsContent>
            <TabsContent value="document-drafting">
              <DocumentDrafting />
            </TabsContent>
            <TabsContent value="prior-art-search">
              <PriorArtSearch />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
