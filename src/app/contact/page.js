import React from "react";
import ContactCard from "../components/ContactCard";
import styles from "@/app/contact/contact.module.css";
import ContactForm from "../components/ContactFrom";

const Contact = () => {
    return (
        <>
        <div className={styles.container} >
            <h1>
                Contact Us
            </h1>
            <ContactCard />

            <section className={styles.contact_section}>
                <h2>We'd love to hear <span>from you</span> </h2>
                <ContactForm />
            </section>

        </div>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.101195892822!2d92.78971797482329!3d24.757719249362037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x374e49dcb63bae9b%3A0x81efa836714a289b!2sNational%20Institute%20of%20Technology%2C%20Silchar!5e0!3m2!1sen!2sin!4v1751524462176!5m2!1sen!2sin" width={100} height={450} style={{border:0}} allowFullScreen="" loading="lazy" className={styles.mapping} referrerPolicy="no-referrer-when-downgrade"></iframe>
        </>
    )
}

export default Contact;