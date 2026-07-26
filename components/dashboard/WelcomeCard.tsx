type WelcomeCardProps = {
    firstName: string;
    greeting: string;
};

const WelcomeCard = ({ firstName, greeting }: WelcomeCardProps) => {
    return (
        <section>
            <p className="font-logo text-[2rem] font-bold mb-1">{greeting}, {firstName}</p>

            <p className="text-text-secondary">
                Here's what's happening with your legal research.
            </p>
        </section>
    )
};

export default WelcomeCard;