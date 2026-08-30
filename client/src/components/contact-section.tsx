import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, MessageSquare, Github, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      toast({
        title: "Error Sending Message",
        description: "Please try again or contact me directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-zinc-50 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-500 to-cyan-500 bg-clip-text text-transparent mb-6">
            Let's Connect
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mb-6"></div>
          <p className="text-xl text-zinc-600">
            Ready to collaborate on something amazing? Let's build the future together!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <motion.div
            className="space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, x: -40 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { staggerChildren: 0.2, duration: 0.8 }
              }
            }}
          >
            {/* Email */}
            <motion.div className="flex items-center space-x-4" variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-zinc-200 shadow-sm text-primary-600">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-zinc-800">Email</h3>
                <p className="text-zinc-600">waqaszulfiqar169@gmail.com</p>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div className="flex items-center space-x-4" variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-zinc-200 shadow-sm text-primary-600">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-zinc-800">Phone</h3>
                <p className="text-zinc-600">+92 313 612 7287</p>
              </div>
            </motion.div>

            {/* Location */}
            <motion.div className="flex items-center space-x-4" variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-zinc-200 shadow-sm text-primary-600">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-zinc-800">Location</h3>
                <p className="text-zinc-600">Vehari, Punjab, Pakistan</p>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div className="pt-8" variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <h3 className="text-lg font-semibold text-zinc-800 mb-4">Connect with me:</h3>
              <div className="flex space-x-4">
                <a href="https://linkedin.com/in/waqas-ali-34a6ab380" target="_blank" rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-zinc-700 hover:text-primary-600 hover:border-primary-600 transition-all border border-zinc-200 shadow-sm">
                  <Linkedin size={24} />
                </a>
                <a href="https://wa.me/923136127287" target="_blank" rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-zinc-700 hover:text-primary-600 hover:border-primary-600 transition-all border border-zinc-200 shadow-sm"
                  aria-label="WhatsApp">
                  <MessageSquare size={24} />
                </a>
                <a href="https://github.com/waqasaliahmed" target="_blank" rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-zinc-700 hover:text-primary-600 hover:border-primary-600 transition-all border border-zinc-200 shadow-sm">
                  <Github size={24} />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="bg-white p-1 rounded-2xl border border-zinc-200 shadow-xl"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl space-y-6">
              <div>
                <Label htmlFor="name" className="text-zinc-700 font-semibold">Name</Label>
                <Input id="name" name="name" type="text" value={formData.name} onChange={handleInputChange} required
                  className="mt-2 bg-zinc-50 border-zinc-200 text-zinc-800 focus:border-primary-500 focus:bg-white transition-all" />
              </div>

              <div>
                <Label htmlFor="email" className="text-zinc-700 font-semibold">Email</Label>
                <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required
                  className="mt-2 bg-zinc-50 border-zinc-200 text-zinc-800 focus:border-primary-500 focus:bg-white transition-all" />
              </div>

              <div>
                <Label htmlFor="subject" className="text-zinc-700 font-semibold">Subject</Label>
                <Input id="subject" name="subject" type="text" value={formData.subject} onChange={handleInputChange} required
                  className="mt-2 bg-zinc-50 border-zinc-200 text-zinc-800 focus:border-primary-500 focus:bg-white transition-all" />
              </div>

              <div>
                <Label htmlFor="message" className="text-zinc-700 font-semibold">Message</Label>
                <Textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required rows={5}
                  className="mt-2 bg-zinc-50 border-zinc-200 text-zinc-800 focus:border-primary-500 focus:bg-white transition-all resize-none" />
              </div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button type="submit" disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white py-3 font-semibold transition-all duration-300">
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <Send className="ml-2" size={16} />
                </Button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
