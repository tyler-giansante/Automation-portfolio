import { Workflow, Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Workflow className="w-6 h-6 text-primary" />
            <span className="font-semibold">
              <span className="gradient-text">Automate</span>
              <span className="text-muted-foreground">.dev</span>
            </span>
          </div>

          {/* Built with */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Automation excellence with</span>
            <Heart className="w-4 h-4 text-destructive fill-destructive" />
            <span>and</span>
            <span className="text-primary font-medium">intelligent workflows</span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Tyler Giansante. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
