import { Award, ChevronRight, MessageSquare, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className=" mx-auto relative flex min-h-screen flex-col">


      <div className="flex relative items-center justify-center flex-col text-center h-[80dvh]  ">

        <img
          src="/image.png"
          alt="Ilustración de museo"
          className="absolute inset-0 brightness-40  -z-10 w-full h-full object-cover  "
        />
        <div className="absolute inset-0 backdrop-blur-xs -z-2 bg-linear-to-r from-black/20 to-black/20 via-transparent w-full h-full "></div>
        <h2 className="text-5xl font-bold text-white mb-4 leading-tight">
          Compartí tu experiencia<br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-blue-300">
            y mejorá nuestro museo
          </span>
        </h2>
        <p className="text-xl text-white max-w-2xl mx-auto mb-8">
          Tus respuestas nos ayudan a crear mejores experiencias culturales para toda la comunidad cordobesa
        </p>
        <Link href="/survey" className="bg-linear-to-r from-blue-500 to-blue-600 text-white px-10 py-4 rounded-full text-lg font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2">
          Comenzar encuesta
          <ChevronRight className="w-5 h-5" />
        </Link>
      </div>


      <div className="bg-white rounded-3xl border max-w-5xl mx-auto shadow-xl p-12 my-16">
        <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">¿Por qué participar?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: MessageSquare,
              title: "Tu voz importa",
              description: "Cada opinión nos ayuda a entender mejor las necesidades de nuestros visitantes"
            },
            {
              icon: TrendingUp,
              title: "Cambios reales",
              description: "Implementamos mejoras basadas en tus sugerencias y comentarios"
            },
            {
              icon: Award,
              title: "Reconocimiento",
              description: "Los participantes entran en sorteos de entradas y beneficios especiales"
            }
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-linear-to-br from-blue-200 to-blue-300 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="text-white w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
