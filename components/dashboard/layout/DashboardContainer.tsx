const DashboardContainer = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    return (
        <div className="w-full px-8 py-6 ">
            {children}
        </div>
    );
};

export default DashboardContainer;