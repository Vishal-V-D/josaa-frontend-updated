// This content would be in a new file, e.g., src/components/SelectCard.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"; // Assuming these are available

interface SelectCardProps {
  title: string;
  description: string;
  onClick: () => void;
  selected?: boolean;
  icon?: React.ReactNode;
  variants?: any; // For framer-motion itemVariants
}

export const SelectCard: React.FC<SelectCardProps> = ({ title, description, onClick, selected, icon, variants }) => {
  return (
    <motion.div variants={variants} className="w-full">
      <Card
        className={`
          bg-card rounded-lg border p-5 cursor-pointer transition-all duration-200 ease-in-out
          ${selected ? 'border-primary shadow-md ring-2 ring-primary' : 'border-border shadow-sm'}
          hover:shadow-lg hover:border-primary
        `}
        onClick={onClick}
      >
        <CardHeader className="p-0">
          <div className="flex items-center space-x-3 mb-2">
            {icon && <div className={`text-primary ${selected ? 'text-primary' : 'text-foreground'}`}>{icon}</div>}
            <CardTitle className={`text-lg ${selected ? 'text-primary' : 'text-foreground'} truncate`}>
              {title}
            </CardTitle>
          </div>
          <CardDescription className="text-muted-foreground mt-1 text-sm">
            {description}
          </CardDescription>
        </CardHeader>
      </Card>
    </motion.div>
  );
};