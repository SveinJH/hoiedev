"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ModeToggle } from "@/components/mode-toggle"
import { Github, Linkedin, Mail, Building, ExternalLink, Calendar } from "lucide-react"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function Portfolio() {
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Create email content
    const subject = `Contact from ${formData.name}`
    const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`
    
    // Open email client with pre-filled content
    window.open(`mailto:sveinjakobhoie@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`, '_blank')
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      message: ""
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.header
        className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <motion.div className="font-geist text-xl font-bold" whileHover={{ scale: 1.05 }}>
            Svein Jakob Høie
          </motion.div>
          <div className="flex items-center space-x-8">
            <nav className="hidden md:flex items-center space-x-8">
              {["experience", "education", "contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="font-manrope text-sm font-medium text-muted-foreground hover:text-foreground transition-colors capitalize"
                >
                  {item}
                </button>
              ))}
            </nav>
            <ModeToggle />
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.h1 className="font-geist text-4xl md:text-6xl font-bold mb-6" variants={fadeInUp}>
            Svein Jakob Høie
          </motion.h1>
          <motion.p className="font-manrope text-xl text-muted-foreground mb-8 max-w-2xl mx-auto" variants={fadeInUp}>
            Software Developer 
          </motion.p>
          <motion.div className="flex justify-center space-x-4" variants={fadeInUp}>
            <Button onClick={() => scrollToSection("experience")} size="lg">
              View My Experience
            </Button>
            <Button variant="outline" onClick={() => scrollToSection("contact")} size="lg">
              Get In Touch
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="container mx-auto px-4 py-24 bg-muted/30">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-geist text-3xl font-bold mb-12 text-center">Experience</h2>
          <motion.div
            className="space-y-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              {
                title: "IT-Consultant",
                company: "Boitano Stavanger AS",
                companyUrl: "https://boitano.no",
                period: "January 2024 - Present",
                description: "Delivering IT consulting services and technical solutions for various clients.",
                tech: ["IT Consulting", "Technical Solutions", "Client Management"]
              },
              {
                title: "Consultant",
                company: "Bouvet ASA",
                companyUrl: "https://bouvet.no",
                period: "June 2021 - December 2023",
                description: "Specialized in data science and machine learning projects, developing innovative solutions using Python and advanced analytics.",
                tech: ["Python", "Jupyter Notebook", "Machine Learning", "Data Science"],
              }
            ].map((experience, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-accent">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="font-geist text-xl mb-2 flex items-center gap-2">
                          {experience.title}
                        </CardTitle>
                        <div className="flex items-center gap-2 mb-2">
                          <button
                            onClick={() => window.open(experience.companyUrl, '_blank')}
                            className="font-manrope text-lg font-semibold text-accent hover:text-accent/80 transition-colors flex items-center gap-1"
                          >
                            {experience.company}
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span className="font-manrope text-sm">{experience.period}</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Education Section */}
      <section id="education" className="container mx-auto px-4 py-24">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-geist text-3xl font-bold mb-12 text-center">Education</h2>
          <div className="space-y-8">
            {[
              {
                degree: "Industrial Economics",
                school: "University of Stavanger",
                year: "2023-2025"
              },
              {
                degree: "Computer Engineering",
                school: "Norwegian University of Science and Technology (NTNU)",
                year: "2018-2021",
                description: "Focused on advanced machine learning algorithms, data science, and software engineering principles.",
              },
            ].map((edu, index) => (
              <motion.div
                key={index}
                className="flex items-start space-x-4"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="w-3 h-3 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <h3 className="font-geist font-semibold text-lg">{edu.degree}</h3>
                  <p className="font-manrope text-muted-foreground">
                    {edu.school} • {edu.year}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-4 py-24 bg-muted/30">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-geist text-3xl font-bold mb-12 text-center">Get In Touch</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-geist text-xl font-semibold mb-4">Let's connect</h3>
              <p className="font-manrope text-muted-foreground mb-6 leading-relaxed">
                Based in Sandnes, Norway. Feel free to reach out!
              </p>
              <div className="flex space-x-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open('https://github.com/SveinJH', '_blank')}
                >
                  <Github className="w-4 h-4 mr-2" />
                  GitHub
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open('https://www.linkedin.com/in/sveinjakobhoie/', '_blank')}
                >
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open('mailto:sveinjakobhoie@gmail.com', '_blank')}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <CardContent className="p-6">
                  <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                      <Input 
                        name="name"
                        placeholder="Your Name" 
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Input 
                        type="email" 
                        name="email"
                        placeholder="Your Email" 
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Textarea 
                        name="message"
                        placeholder="Your Message" 
                        rows={4} 
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full">Send Message</Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="font-manrope text-sm text-muted-foreground">
            © 2025 Svein Jakob Høie.
          </p>
        </div>
      </footer>
    </div>
  )
}
