import { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface ButtonProps {
    children: ReactNode;
    variant?: "primary" | "outline" | "ghost";
    size?: "md" | "lg";
    className?: string;
    asChild?: boolean;
}

export const Button = ({
    children,
    variant = "primary",
    size = "md",
    className,
    asChild = false,
    ...props
}: ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) => {
    const baseStyles = "inline-flex items-center justify-center font-bold transition-all cursor-pointer rounded-full";

    const variants = {
        primary: "bg-blue-600 text-white shadow-md hover:bg-blue-700",
        outline: "bg-white border-2 border-gray-100 text-gray-500 hover:bg-gray-50",
        ghost: "bg-transparent text-gray-500 hover:bg-gray-50",
    };

    const sizes = {
        md: "px-6 py-2 text-sm",
        lg: "px-8 py-3 text-base",
    };

    const Component = "button";

    return (
        <Component
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {children}
        </Component>
    );
};
