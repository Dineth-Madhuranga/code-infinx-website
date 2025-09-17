export function ClientsSection() {
  const clients = [
    { name: "TechCorp", logo: "/techcorp-logo.png" },
    { name: "StartupX", logo: "/startupx-logo.jpg" },
    { name: "InnovateLab", logo: "/innovatelab-logo.png" },
    { name: "ScaleUp", logo: "/scaleup-logo.jpg" },
    { name: "FutureFlow", logo: "/futureflow-logo.jpg" },
    { name: "DataDrive", logo: "/datadrive-logo.jpg" },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-muted-foreground text-lg">Trusted by innovative companies</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
            >
              <img
                src={client.logo || "/placeholder.svg"}
                alt={`${client.name} logo`}
                className="h-12 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
