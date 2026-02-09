import { Mail, Phone, MapPin } from "lucide-react";

const ContactCEO = () => {

  return (
    <section id="contact" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Info */}
          <div>
            <span className="text-primary font-semibold tracking-wider text-sm">
              GET IN TOUCH
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-secondary-foreground mt-2 mb-6">
              Contact Our CEO
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Have a project in mind? Want to discuss your construction needs directly
              with our leadership? Reach out to our CEO for personalized attention
              and expert guidance.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-sm flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-secondary-foreground">Phone</h4>
                  <a href="tel:+15551234567" className="text-muted-foreground hover:text-primary transition-colors">
                    (555) 123-4567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-sm flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-secondary-foreground">Email</h4>
                  <a href="mailto:ceo@elanoconstruction.com" className="text-muted-foreground hover:text-primary transition-colors">
                    ceo@elanoconstruction.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-sm flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-secondary-foreground">Office</h4>
                  <p className="text-muted-foreground">
                    1234 Construction Ave<br />
                    Houston, TX 77001
                  </p>
                </div>
              </div>
            </div>

            {/* CEO Info Card */}
            <div className="bg-secondary-foreground/5 border border-border/30 p-6 rounded-sm">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary rounded-sm flex items-center justify-center">
                  <span className="text-primary-foreground text-2xl font-bold">FK</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-secondary-foreground">Farag Kalds</h4>
                  <p className="text-muted-foreground">CEO & Founder</p>
                  <p className="text-sm text-primary mt-1">20+ Years Experience</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Message */}
          <div className="bg-card p-8 md:p-10 rounded-sm shadow-xl flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">Need a Quote?</h3>
              <p className="text-lg text-muted-foreground">
                If you need a quote, please contact me directly using the information provided.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCEO;
