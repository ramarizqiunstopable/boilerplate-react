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
                <FormLabel className="text-white/80">{field.label}</FormLabel>
                <FormControl>
                  <Input 
                    type={field.type || 'text'} 
                    placeholder={field.placeholder} 
                    {...formField} 
                    className="border-white/20 bg-white/5 text-white placeholder:text-white/40 focus-visible:ring-white/30"
                  />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
        ))}
        <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
          {submitText}
        </Button>
      </form>
    </Form>
  );
}
