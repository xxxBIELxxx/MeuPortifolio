import { useEffect, useState, useRef } from "react"; 
import { Mail, User, MessageSquare, Send, CheckCircle, MapPin, Phone } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Mensagem é obrigatória';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setSubmitted(false);
      }, 3000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div id="contato" className="min-h-screen p-6 flex items-center justify-center mt-10">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8">
        
        {/* Info Section */}
        <div className="text-white space-y-8 flex flex-col justify-center">
          <div>
            <div id='projectCard' className="projetosLink flex w-full bg-[#283784] border border-blue-700 items-center justify-center ">
                <p>Entre em contato</p>
            </div>
            <p className="text-xl text-gray-300 leading-relaxed mt-15">
              Tem algum projeto em mente? Estou sempre aberto a novas oportunidades e colaborações.
            </p>
          </div>

          <div className="space-y-6 mt-15">
            <div className="flex items-start gap-4 group">
              <div className="bg-purple-500/20 p-3 rounded-lg group-hover:bg-purple-500/30 transition-colors">
                <Mail className="text-purple-400" size={24} />
              </div>
              <div>
                <h3 className="flex relative font-semibold text-lg mb-1 alig-center">Email</h3>
                <p className="text-gray-400">gabrielsantos.oly@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="bg-pink-500/20 p-3 rounded-lg group-hover:bg-pink-500/30 transition-colors">
                <Phone className="text-pink-400" size={24} />
              </div>
              <div>
                <h3 className="flex relative font-semibold text-lg mb-1 alig-center">Telefone</h3>
                <p className="text-gray-400">(77) 999612451</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="bg-blue-500/20 p-3 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                <MapPin className="text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="flex relative font-semibold text-lg mb-1">Localização</h3>
                <p className="text-gray-400">Brasília, DF - Brasil</p>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <p className="text-gray-400 text-sm">
              Respondo todas as mensagens em até 24 horas úteis.
            </p>
          </div>
        </div>

        {/* Form Section */}
        <div className="text-white backdrop-blur-lg rounded-2xl p-8 ">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="bg-green-500/20 p-4 rounded-full">
                <CheckCircle className="text-green-400" size={64} />
              </div>
              <h2 className="text-3xl font-bold text-black">Mensagem Enviada!</h2>
              <p className="text-gray-300">
                Obrigado pelo contato. Retornarei em breve!
              </p>
            </div>
          ) : (
            <div>
              <h2 className="text-2xl font-bold text-shadow-[-2px_2px_#B11313] text-shadow-[-2px 1px #283784] text-white mb-6">Envie sua Mensagem</h2>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Nome *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 text-black" size={20} />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder="seu@email.com"
                    />
                  </div>
                  {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Telefone
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 text-black" size={20} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Assunto
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    placeholder="Sobre o que gostaria de falar?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Mensagem *
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 text-gray-400" size={20} />
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5"
                      className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                      placeholder="Escreva sua mensagem aqui..."
                    />
                  </div>
                  {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
                >
                  <Send size={20} />
                  Enviar Mensagem
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
