
const services = [
    { id: 1, name: "Web Development", price: 80000 },
    { id: 2, name: "UI Design", price: 50000 },
    { id: 3, name: "SEO", price: 30000 },
];

function Service () {
    return (
        <section>
            {services.map((service) => (
                <div key={service.id}>
                    <h2>{service.name}</h2>
                    <h2>${service.price.toLocaleString()}</h2>
                </div>
            ))}
        </section>
    )
}

export default Service;