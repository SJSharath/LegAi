import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Header } from '@/components/header';
import { ClaimSuggestion } from '@/components/claim-suggestion';
import { DocumentDrafting } from '@/components/document-drafting';
import { PriorArtSearch } from '@/components/prior-art-search';
import { Gavel, FileText, FileSearch } from 'lucide-react';
import { WelcomeHeader } from '@/components/welcome-header';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col items-center gap-8 p-4 md:p-8">
        <div className="w-full max-w-5xl">
          <WelcomeHeader />

          <Tabs defaultValue="claim-suggestion" className="w-full">
            <TabsList className="grid h-auto w-full grid-cols-1 gap-2 rounded-lg border bg-card p-2 md:grid-cols-3">
              <TabsTrigger
                value="claim-suggestion"
                className="py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md"
              >
                <Gavel className="mr-2 h-4 w-4" />
                Claim Suggestion
              </TabsTrigger>
              <TabsTrigger
                value="document-drafting"
                className="py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md"
              >
                <FileText className="mr-2 h-4 w-4" />
                Document Drafting
              </TabsTrigger>
              <TabsTrigger
                value="prior-art-search"
                className="py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md"
              >
                <FileSearch className="mr-2 h-4 w-4" />
                Prior Art Search
              </TabsTrigger>
            </TabsList>
            <TabsContent value="claim-suggestion" className="mt-6">
              <ClaimSuggestion />
            </TabsContent>
            <TabsContent value="document-drafting" className="mt-6">
              <DocumentDrafting />
            </TabsContent>
            <TabsContent value="prior-art-search" className="mt-6">
              <PriorArtSearch />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
