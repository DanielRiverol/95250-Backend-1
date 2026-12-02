class ServiceManager {
  constructor() {
    this.services = [
      {
        id: 1,
        name: "Consulta médica",
        category: "salud",
        price: 15000,
        available: true
      },
      {
        id: 2,
        name: "Corte de cabello",
        category: "estetica",
        price: 8000,
        available: true
      },
      {
        id: 3,
        name: "Clase de apoyo",
        category: "educacion",
        price: 5000,
        available: false
      }
    ];
  }

  getAll() {
    return this.services;
  }

  getById(id) {
    return this.services.find(
      service => service.id === Number(id)
    );
  }

  create(data) {
    const newService = {
      id: Date.now(),
      name: data.name,
      category: data.category,
      price: Number(data.price),
      available: data.available ?? true
    };

    this.services.push(newService);

    return newService;
  }

update(id, data) {
  const service = this.getById(id);

  if (!service) {
    return null;
  }

  service.name = data.name;
  service.category = data.category;
  service.price = Number(data.price);
  service.available = data.available;

  return service;
}

  delete(id) {
    const index = this.services.findIndex(
      service => service.id === Number(id)
    );

    if (index === -1) {
      return false;
    }

    this.services.splice(index, 1);

    return true;
  }
}

const serviceManager = new ServiceManager();

export default serviceManager;