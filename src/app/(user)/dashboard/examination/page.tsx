
"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { useRouter } from "next/navigation";


const questions = [
  {
    name: "socialEnergy",
    label: "How do you recharge your social battery?",
    options: [
      { value: "outgoing", label: "By going out and being with people" },
      { value: "homebody", label: "By spending quiet time alone" },
      { value: "balanced", label: "A healthy mix of both" },
    ],
  },
  {
    name: "idealDate",
    label: "What's your ideal first date?",
    options: [
      { value: "adventurous", label: "Something adventurous like hiking or an escape room" },
      { value: "classic", label: "A classic dinner and a movie" },
      { value: "casual", label: "A casual coffee and a good conversation" },
    ],
  },
  {
    name: "loveLanguage",
    label: "How do you primarily show affection?",
    options: [
        { value: "words", label: "With words of affirmation and compliments" },
        { value: "actions", label: "Through acts of service and helping out" },
        { value: "gifts", label: "By giving thoughtful gifts" },
        { value: "touch", label: "Through physical touch and closeness" },
    ]
  },
   {
    name: "communicationStyle",
    label: "What's your communication style in a relationship?",
    options: [
        { value: "direct", label: "I'm direct and say what's on my mind" },
        { value: "listener", label: "I prefer to listen and understand first" },
        { value: "humorous", label: "I use humor to keep things light" },
    ]
  }
];

const formSchema = z.object({
  socialEnergy: z.string().min(1, { message: "Please select an option." }),
  idealDate: z.string().min(1, { message: "Please select an option." }),
  loveLanguage: z.string().min(1, { message: "Please select an option." }),
  communicationStyle: z.string().min(1, { message: "Please select an option." }),
});

type FormValues = z.infer<typeof formSchema>;


export default function ExaminationPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const methods = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        socialEnergy: "",
        idealDate: "",
        loveLanguage: "",
        communicationStyle: "",
    }
  });
  
  const { handleSubmit, trigger } = methods;

  const processForm = (data: FormValues) => {
    console.log("Form Submitted", data);
    setIsCompleted(true);
    toast({
        title: "Examination Complete!",
        description: "Your responses have been saved to your profile.",
    });
  };

  const nextStep = async () => {
    const fieldName = questions[currentStep].name as keyof FormValues;
    const isValid = await trigger(fieldName);
    if (isValid) {
      if (currentStep < questions.length - 1) {
        setCurrentStep(step => step + 1);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(step => step - 1);
    }
  };
  
  if (isCompleted) {
    return (
        <Card className="max-w-2xl mx-auto">
            <CardContent className="p-10 text-center">
                 <CheckCircle className="h-16 w-16 mx-auto text-green-500 mb-4" />
                <h2 className="text-2xl font-bold font-headline">Thank You!</h2>
                <p className="text-muted-foreground mt-2 mb-6">Your profile is now more complete. You can now explore other profiles.</p>
                <Button onClick={() => router.push('/browse')}>Browse Profiles</Button>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Tell Us More About You</CardTitle>
        <CardDescription>This will help us find better matches for you.</CardDescription>
        <div className="pt-4">
            <Progress value={(currentStep / questions.length) * 100} />
            <p className="text-sm text-muted-foreground mt-2">Question {currentStep + 1} of {questions.length}</p>
        </div>
      </CardHeader>
      <CardContent>
        <FormProvider {...methods}>
            <form onSubmit={handleSubmit(processForm)}>
                {questions.map((q, index) => (
                    <div key={q.name} className={currentStep === index ? 'block' : 'hidden'}>
                        <FormField
                            control={methods.control}
                            name={q.name as keyof FormValues}
                            render={({ field }) => (
                                <FormItem className="space-y-3">
                                <FormLabel className="text-lg font-semibold">{q.label}</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="flex flex-col space-y-2"
                                    >
                                    {q.options.map(option => (
                                        <FormItem key={option.value} className="flex items-center space-x-3 space-y-0 p-3 rounded-md border has-[:checked]:bg-secondary">
                                            <FormControl>
                                                <RadioGroupItem value={option.value} />
                                            </FormControl>
                                            <FormLabel className="font-normal cursor-pointer w-full">
                                                {option.label}
                                            </FormLabel>
                                        </FormItem>
                                    ))}
                                    </RadioGroup>
                                </FormControl>
                                </FormItem>
                            )}
                            />
                    </div>
                ))}
                
                <div className="mt-8 flex justify-between">
                    <Button type="button" variant="outline" onClick={prevStep} disabled={currentStep === 0}>
                        <ChevronLeft className="mr-2" /> Previous
                    </Button>

                    {currentStep < questions.length - 1 ? (
                         <Button type="button" onClick={nextStep}>
                            Next <ChevronRight className="ml-2" />
                        </Button>
                    ) : (
                        <Button type="submit">
                           Finish & Save <CheckCircle className="ml-2" />
                        </Button>
                    )}
                </div>
            </form>
        </FormProvider>
      </CardContent>
    </Card>
  );
}
