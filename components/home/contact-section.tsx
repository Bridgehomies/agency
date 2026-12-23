"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import { Mail, MapPin, Phone, Send } from "lucide-react"
import emailjs from "@emailjs/browser"
import { parsePhoneNumberFromString, isSupportedCountry } from "libphonenumber-js/max"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// ISO 3166-1 alpha-2 country and territory codes.
const countryCodes = "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ")
const countryNames = new Intl.DisplayNames(["en"], { type: "region" })
const countries = countryCodes
  .map(code => ({ code, name: countryNames.of(code) ?? code }))
  .sort((a, b) => a.name.localeCompare(b.name))

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [country, setCountry] = useState("")
  const { toast } = useToast()
  const formRef = useRef<HTMLFormElement | null>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting || !e.currentTarget.reportValidity()) return
    if (!country) {
      document.getElementById("from_country")?.focus()
      toast({ title: "Select a country", variant: "destructive" })
      return
    }
    const phoneInput = e.currentTarget.elements.namedItem("from_phone") as HTMLInputElement
    const defaultCountry = isSupportedCountry(country) ? country : undefined
    const phone = parsePhoneNumberFromString(phoneInput.value, { defaultCountry, extract: false })
    const type = phone?.getType()
    if (!phone?.isValid() || (type !== "MOBILE" && type !== "FIXED_LINE_OR_MOBILE")) {
      phoneInput.setCustomValidity("Enter a valid mobile number, including the country code if needed.")
      phoneInput.reportValidity()
      return
    }
    phoneInput.value = phone.number
    setIsSubmitting(true)

    emailjs
      .sendForm(
        "service_yz7c03r",
        "template_pb2wiws",
        formRef.current!,
        "5IX3QNnJjkXWCygF4"
      )
      .then(
        () => {
          setIsSubmitting(false)
          toast({
            title: "Message sent!",
            description: "We'll get back to you as soon as possible.",
          })
          formRef.current?.reset()
          setCountry("")
        },
        (error) => {
          setIsSubmitting(false)
          toast({
            title: "Something went wrong",
            description: "Please try again or contact us directly.",
            variant: "destructive",
          })
          console.error("Email error:", error)
        }
      )
  }

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Have a project in mind? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div
          >
            <div className="space-y-8">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-lg font-medium mb-1">Email</h4>
                  <p className="text-muted-foreground">info@bridgehomies.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-lg font-medium mb-1">Phone</h4>
                  <p className="text-muted-foreground">  +92 325 6757270</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-lg font-medium mb-1">Office</h4>
                  <p className="text-muted-foreground">
                    164, Block G-1, Phase-1, Johar Town, Lahore
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Form */}
          <div
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-6 bg-muted/30 p-6 sm:p-8 rounded-xl"
            >
              <h3 className="text-2xl font-bold mb-6">Send us a message</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="from_name" className="text-sm font-medium">
                    Name
                  </label>
                  <Input
                    id="from_name"
                    name="from_name"
                    placeholder="Your name"
                    autoComplete="name"
                    pattern={String.raw`[\p{L}\p{M}]+( [\p{L}\p{M}]+)*`}
                    title="Enter letters and spaces only."
                    required
                    className="bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="reply_to" className="text-sm font-medium">
                    Email
                  </label>
                  <Input
                    id="reply_to"
                    name="reply_to"
                    type="email"
                    autoComplete="email"
                    placeholder="Your email"
                    required
                    className="bg-background"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="from_phone" className="text-sm font-medium">
                  Phone
                </label>
                <Input
                  id="from_phone"
                  name="from_phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+92 300 1234567"
                  onChange={event => event.currentTarget.setCustomValidity("")}
                  title="Enter a mobile number with its country code, using digits and optional spaces."
                  required
                  className="bg-background"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="from_country" className="text-sm font-medium">
                  Country
                </label>
                <Select
                  value={country}
                  onValueChange={value => {
                    setCountry(value)
                    const phone = formRef.current?.elements.namedItem("from_phone") as HTMLInputElement | null
                    phone?.setCustomValidity("")
                  }}
                  required
                >
                  <SelectTrigger id="from_country" className="bg-background" aria-label="Country">
                    <SelectValue placeholder="Select a country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map(({ code, name }) => (
                      <SelectItem key={code} value={code} textValue={name}>{name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <input type="hidden" name="from_country" value={country ? countryNames.of(country) ?? country : ""} />
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="How can we help you?"
                  required
                  className="bg-background"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your project..."
                  rows={5}
                  required
                  className="bg-background resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full group bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white shadow-lg hover:shadow-primary/20 transition-all duration-300"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
