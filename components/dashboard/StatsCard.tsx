import { BookOpen, Bookmark, Download, Upload } from "lucide-react";

const StatsCard = () => {
    return ( 
        <section className="mt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="flex flex-col border border-border p-4 rounded-2xl bg-white">
                    <div className="flex items-center justify-between">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 mb-1">
                            <BookOpen className="h-4.5 w-4.5 text-primary"/>
                        </div>
                        <span className="text-[0.7rem] text-green-600 bg-green-100 rounded-full py-0.5 px-1 font-semibold">
                            ↑ 12% this month
                        </span>
                    </div>
                    <p className="font-logo font-bold text-[1.8rem]">142</p>
                    <p className="text-text-secondary text-[0.9rem]">Cases read</p>
                </div>

                <div className="flex flex-col border border-border p-4 rounded-2xl bg-white">
                    <div className="flex items-center justify-between">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 mb-1">
                            <Bookmark className="h-4.5 w-4.5 text-primary"/>
                        </div>
                        <span className="text-[0.7rem] text-green-600 bg-green-100 rounded-full py-0.5 px-1 font-semibold">
                            +5 this month
                        </span>
                    </div>
                    <p className="font-logo font-bold text-[1.8rem]">38</p>
                    <p className="text-text-secondary text-[0.9rem]">Saved cases</p>
                </div>

                <div className="flex flex-col border border-border p-4 rounded-2xl bg-white">
                    <div className="flex items-center justify-between">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 mb-1">
                            <Download className="h-4.5 w-4.5 text-primary"/>
                        </div>
                        <span className="text-[0.7rem] text-green-600 bg-green-100 rounded-full py-0.5 px-1 font-semibold">
                            ↑ 8% this month
                        </span>
                    </div>
                    <p className="font-logo font-bold text-[1.8rem]">142</p>
                    <p className="text-text-secondary text-[0.9rem]">Downloads</p>
                </div>

                <div className="flex flex-col border border-border p-4 rounded-2xl bg-white">
                    <div className="flex items-center justify-between">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 mb-1">
                            <Upload className="h-4.5 w-4.5 text-primary"/>
                        </div>
                        <span className="text-[0.7rem] text-green-600 bg-green-100 rounded-full py-0.5 px-1 font-semibold">
                            2 pending
                        </span>
                    </div>
                    <p className="font-logo font-bold text-[1.8rem]">5</p>
                    <p className="text-text-secondary text-[0.9rem]">Contributions</p>
                </div>

            </div>
        </section>
     );
}
 
export default StatsCard;