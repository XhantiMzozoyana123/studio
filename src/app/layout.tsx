import type { Metadata } from 'next';
import './globals.css';
import { Navigation } from '@/components/Navigation';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'Indima Gradlink | Empowering Careers, Connecting Talent',
  description: 'Indima Gradlink is an AI-powered platform designed to connect recent graduates with top-tier employment opportunities and empower organizations with verified talent.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <FirebaseClientProvider>
          <Navigation />
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t bg-white py-12">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                  <div className="flex items-center gap-2 font-headline font-bold text-2xl text-primary mb-4">
                    <div className="p-1 rounded bg-accent">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6 text-white"
                      >
                        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                        <rect width="20" height="14" x="2" y="6" rx="2" />
                      </svg>
                    </div>
                    <span>Indima Gradlink</span>
                  </div>
                  <p className="text-muted-foreground max-w-sm">
                    Indima Gradlink: Cultivating professional growth by connecting high-potential graduates with forward-thinking employers.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-4 text-primary">For Candidates</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><a href="/jobs" className="hover:text-accent transition-colors">Browse Jobs</a></li>
                    <li><a href="/dashboard/graduate" className="hover:text-accent transition-colors">Candidate Portal</a></li>
                    <li><a href="#" className="hover:text-accent transition-colors">Career Resources</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-4 text-primary">For Employers</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><a href="/dashboard/employer" className="hover:text-accent transition-colors">Post an Opening</a></li>
                    <li><a href="#" className="hover:text-accent transition-colors">Talent Sourcing</a></li>
                    <li><a href="#" className="hover:text-accent transition-colors">Employer Solutions</a></li>
                  </ul>
                </div>
              </div>
              <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                © {new Date().getFullYear()} Indima Gradlink. All rights reserved.
              </div>
            </div>
          </footer>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
