import Container from "../ui/Container";

const About = () => {
    return ( 
        <section className="bg-[#F8F8F8] border-y border-border text-center mt-8 mb-8 py-10">
            <Container className="max-w-6xl mx-auto">
                <p className="section-heading mb-3">Our Story</p>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <p className="section-text mb-3">Empowering South African students through trusted legal research.</p>
                    <p className="text-body">
                        Verdict is a legal research platform built to help South African law students discover, understand, and study landmark 
                        cases with confidence. Every summary is attorney-verified, organised by area of law, and designed to make legal research 
                        faster, simpler, and more accessible.
                    </p>
                </div>
                <div>

                </div>
                    
                
            </Container>
        </section>
     );
}
 
export default About;