function ServiceGridCard({icon, name, description, meta}){
    return(
        <div class="service-card">
            <div class="icon">{icon}</div>
            <h3>{name}</h3>
            <p>{description}</p>
            <button class="cta">{meta}</button>
         </div>
    );
}

export default ServiceGridCard