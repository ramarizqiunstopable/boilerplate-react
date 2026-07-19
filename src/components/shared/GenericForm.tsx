/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from 'react-hook-form';
import type { DefaultValues } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export interface FieldConfig {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
}

interface GenericFormProps<T extends z.ZodType<any, any>> {
  schema: T;
  defaultValues: DefaultValues<z.infer<T>>;
  onSubmit: (values: z.infer<T>) => void;
  fields: FieldConfig[];
  submitText?: string;
}

export function GenericForm<T extends z.ZodType<any, any>>({
  schema,
  defaultValues,
  onSubmit,
  fields,
  submitText = 'Submit',
}: GenericFormProps<T>) {
  const form = useForm<z.infer<T>>({
    resolver: zodResolver(schema) as any,
    defaultValues: defaultValues as any,
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {fields.map((field) => (
          <FormField
            key={field.name}
            control={form.control}
            name={field.name as any}
            render={({ field: formField }: any) => (
              <FormItem>
                <FormLabel className="text-foreground font-medium">{field.label}</FormLabel>
                <FormControl>
                  <Input 
                    type={field.type || 'text'} 
                    placeholder={field.placeholder} 
                    {...formField} 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </FormControl>
                <FormMessage className="text-destructive text-sm font-medium" />
              </FormItem>
            )}
          />
        ))}
        <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium">
          {submitText}
        </Button>
      </form>
    </Form>
  );
}
