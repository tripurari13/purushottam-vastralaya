/* Purushottam Vastralaya & Dresses — Card primitive
   Design System §4.3, §5.4: Rectangular with subtle radius, warm border,
   no heavy shadow by default. Content sits on page canvas.
*/

import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  function Card({ padded = true, className, children, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={[
          "card-product",
          padded ? "p-6" : "",
          className,
        ].join(" ").trim()}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export interface CardMediaProps extends React.HTMLAttributes<HTMLDivElement> {
  aspect?: "portrait" | "square" | "landscape";
}

export const CardMedia = React.forwardRef<HTMLDivElement, CardMediaProps>(
  function CardMedia({ aspect = "portrait", className, children, ...props }, ref) {
    const ASPECT_CLASSES: Record<string, string> = {
      portrait: "aspect-[3/4]",
      square: "aspect-[1/1]",
      landscape: "aspect-[16/9]",
    };
    return (
      <div
        ref={ref}
        className={[
          "relative overflow-hidden bg-beige border-b border-subtle",
          ASPECT_CLASSES[aspect],
          className,
        ].join(" ").trim()}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardMedia.displayName = "CardMedia";

export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  function CardContent({ className, children, ...props }, ref) {
    return (
      <div ref={ref} className={["pt-4", className].join(" ").trim()} {...props}>
        {children}
      </div>
    );
  }
);

CardContent.displayName = "CardContent";
