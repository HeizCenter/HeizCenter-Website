"use client";

import { trackLead } from "@/lib/consent";
import { getLeadAttribution } from "@/lib/attribution";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  emergencyFormSchema,
  EmergencyFormData,
} from "@/lib/validations/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, AlertCircle, Loader2, AlertTriangle, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { CONTACT } from "@/lib/config/contact";

export function EmergencyForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    control,
  } = useForm({
    resolver: zodResolver(emergencyFormSchema),
    mode: "onBlur", // Validate on blur for better UX - shows consent error before submit
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      postalCode: "",
      city: "",
      description: "",
      gdprConsent: false,
      honeypot: "",
    },
  });

  const onSubmit = async (data: EmergencyFormData) => {
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/emergency", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, attribution: getLeadAttribution() }),
      });

      const result = await response.json();

      if (result.success) {
        trackLead("notdienst");
        const baseMsg =
          result.message ||
          "Ihre Notfallanfrage wurde erfasst! Wir rufen Sie umgehend zurück.";
        setSubmitStatus({
          type: "success",
          message: result.leadId ? `${baseMsg} (Anfrage-Nr. ${result.leadId})` : baseMsg,
        });
        reset();
      } else {
        setSubmitStatus({
          type: "error",
          message: result.error || "Ein Fehler ist aufgetreten",
        });
      }
    } catch (err) {
      console.error("Emergency form submission error:", err);
      setSubmitStatus({
        type: "error",
        message:
          `Ein Fehler ist aufgetreten. Bitte rufen Sie uns direkt an: ${CONTACT.PHONE_DISPLAY}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Emergency Warning */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-bold text-red-800 mb-1">24/7 Notdienst</h3>
          <p className="text-sm text-red-700 mb-2">
            Bei lebensbedrohlichen Situationen (Gasgeruch, Wasserrohrbruch)
            rufen Sie bitte sofort an:
          </p>
          <a
            href={`tel:${CONTACT.PHONE_LINK}`}
            className="inline-block bg-red-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            {CONTACT.PHONE_DISPLAY}
          </a>
        </div>
      </div>

      {/* Wartungsvertrag Requirement Notice */}
      <div className="bg-amber-50 border border-amber-300 rounded-lg p-4 mb-6 flex items-start gap-3">
        <ShieldCheck className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-bold text-amber-800 mb-1">Wichtiger Hinweis</h3>
          <p className="text-sm text-amber-700 mb-2">
            Unser 24/7-Notdienst steht <strong>nur Kunden mit einem gültigen Wartungsvertrag</strong> zur Verfügung.
            Ohne bestehenden Wartungsvertrag können wir keinen Notdiensteinsatz übernehmen.
          </p>
          <Link
            href="/wartungsvertrag"
            className="inline-flex items-center gap-2 text-sm font-medium text-amber-800 hover:text-amber-900 underline"
          >
            <ShieldCheck className="h-4 w-4" />
            Wartungsvertrag abschließen
          </Link>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Success/Error Message */}
        {submitStatus.type && (
          <div
            className={`p-4 rounded-lg flex items-start gap-3 ${
              submitStatus.type === "success"
                ? "bg-green-50 text-green-800 border border-green-200"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            {submitStatus.type === "success" ? (
              <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
            )}
            <p className="text-sm">{submitStatus.message}</p>
          </div>
        )}

        {/* Contact Info */}
        <div>
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            {...register("name")}
            placeholder="Ihr vollständiger Name"
            className={errors.name ? "border-red-500" : ""}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="email">E-Mail (optional)</Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              placeholder="ihre.email@example.com"
              className={errors.email ? "border-red-500" : ""}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="phone">Telefon *</Label>
            <Input
              id="phone"
              type="tel"
              {...register("phone")}
              placeholder={CONTACT.PHONE_DISPLAY}
              className={errors.phone ? "border-red-500" : ""}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>
        </div>
        <p className="text-xs text-slate-500 -mt-4">
          Wir rufen Sie umgehend zurück
        </p>

        {/* Address */}
        <div>
          <Label htmlFor="address">Adresse *</Label>
          <Input
            id="address"
            {...register("address")}
            placeholder="Straße und Hausnummer"
            className={errors.address ? "border-red-500" : ""}
          />
          {errors.address && (
            <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="postalCode">PLZ *</Label>
            <Input
              id="postalCode"
              {...register("postalCode")}
              placeholder="86150"
              maxLength={5}
              className={errors.postalCode ? "border-red-500" : ""}
            />
            {errors.postalCode && (
              <p className="text-red-500 text-sm mt-1">
                {errors.postalCode.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="city">Ort *</Label>
            <Input
              id="city"
              {...register("city")}
              placeholder="Augsburg"
              className={errors.city ? "border-red-500" : ""}
            />
            {errors.city && (
              <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>
            )}
          </div>
        </div>

        {/* Emergency Type */}
        <div>
          <Label htmlFor="emergencyType">Art des Notfalls *</Label>
          <Select
            onValueChange={(value) => {
              setValue("emergencyType", value as EmergencyFormData["emergencyType"]);
            }}
          >
            <SelectTrigger
              className={errors.emergencyType ? "border-red-500" : ""}
            >
              <SelectValue placeholder="Bitte wählen..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="heizung_ausfall">Heizungsausfall</SelectItem>
              <SelectItem value="wasserrohrbruch">
                Rohrbruch / Wasserschaden
              </SelectItem>
              <SelectItem value="gasgeruch">Gasgeruch</SelectItem>
              <SelectItem value="verstopfung">Verstopfung / Abfluss</SelectItem>
              <SelectItem value="other">Warmwasserausfall / Sonstiges</SelectItem>
            </SelectContent>
          </Select>
          {errors.emergencyType && (
            <p className="text-red-500 text-sm mt-1">
              {errors.emergencyType.message}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <Label htmlFor="description">Beschreibung des Notfalls *</Label>
          <Textarea
            id="description"
            {...register("description")}
            placeholder="Beschreiben Sie kurz, was passiert ist..."
            rows={4}
            className={errors.description ? "border-red-500" : ""}
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* GDPR Consent */}
        <div className="flex items-start gap-2">
          <Controller
            name="gdprConsent"
            control={control}
            render={({ field }) => (
              <Checkbox
                id="gdprConsent"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            )}
          />
          <Label htmlFor="gdprConsent" className="text-sm leading-relaxed">
            Ich akzeptiere die{" "}
            <a
              href="/datenschutz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0F5B78] hover:underline"
              onClick={(e) => e.stopPropagation()}
            >
              Datenschutzerklärung
            </a>{" "}
            *
          </Label>
        </div>
        {errors.gdprConsent && (
          <p className="text-red-500 text-sm mt-1">
            {errors.gdprConsent.message}
          </p>
        )}

        {/* Honeypot */}
        <input
          type="text"
          {...register("honeypot")}
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
        />

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-red-600 hover:bg-red-700 text-white"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              Wird gesendet...
            </>
          ) : (
            <>
              <AlertTriangle className="h-4 w-4 mr-2" />
              Notfall melden
            </>
          )}
        </Button>

        <p className="text-xs text-slate-500 text-center">
          * Pflichtfelder
        </p>
      </form>
    </div>
  );
}
