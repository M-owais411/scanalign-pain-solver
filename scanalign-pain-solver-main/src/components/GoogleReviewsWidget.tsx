import { ExternalLink } from "lucide-react";

const GoogleReviewsWidget = () => {
  return (
    <div className="mt-8 animate-fade-in">
      <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 border border-border shadow-medical">
        <div className="flex items-center justify-center gap-3 mb-4">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/120px-Google_%22G%22_logo.svg.png" 
            alt="Google Logo" 
            className="w-6 h-6"
          />
          <h3 className="text-lg font-semibold text-foreground">See Our Google Reviews</h3>
        </div>
        
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            Read authentic reviews from our patients on Google
          </p>
          <a
            href="https://share.google/3pacO1drxedvzHJY8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-medium transition-colors"
          >
            View Google Reviews
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default GoogleReviewsWidget;