'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UploadCloud, File, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ingestCsvData, IngestCsvInput } from '@/ai/flows/ingest-csv-flow';

export function CsvUploader({ title, description, dataType }: { title: string, description: string, dataType: 'student' | 'company' }) {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const selectedFile = event.target.files[0];
      if (selectedFile && selectedFile.type === "text/csv") {
        setFile(selectedFile);
      } else {
        toast({
            title: "Invalid File Type",
            description: "Please select a valid .csv file.",
            variant: "destructive",
        });
        setFile(null);
        event.target.value = ''; // Reset the input
      }
    }
  };

  const handleUpload = async () => {
    if (file) {
      setIsLoading(true);
      try {
        const reader = new FileReader();
        reader.onload = async (e) => {
          const csvData = e.target?.result as string;
          if (csvData) {
            const input: IngestCsvInput = { csvData, dataType };
            const result = await ingestCsvData(input);
            
            if (result.success) {
              toast({
                title: "Upload Successful",
                description: result.message,
                variant: "default",
              });
               console.log('Parsed JSON data:', result.jsonData); // You can process this data further
            } else {
              throw new Error(result.message);
            }
          }
          setFile(null);
        };

        reader.readAsText(file);

      } catch (error: any) {
        toast({
          title: "Upload Failed",
          description: error.message || "An unexpected error occurred.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    } else {
      toast({
        title: "No File Selected",
        description: "Please select a CSV file to upload.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <UploadCloud /> {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="file:text-primary file:font-medium"
          disabled={isLoading}
        />
        {file && (
          <div className="flex items-center gap-2 p-2 rounded-md bg-muted text-sm">
            <File className="h-4 w-4" />
            <span className="font-medium">{file.name}</span>
            <span className="text-muted-foreground">({(file.size / 1024).toFixed(2)} KB)</span>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleUpload} disabled={!file || isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 animate-spin" />
          ) : (
            <UploadCloud className="mr-2" />
          )}
          {isLoading ? 'Processing...' : 'Upload File'}
        </Button>
      </CardFooter>
    </Card>
  );
}
