import ownerDashStats from '@/data/ownerDashStats.json'
import ownerProperties from '@/data/ownerProperties.json'
import {
    Card,
    CardHeader,
    CardContent,
    CardDescription,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default function OwnerPortal() {
    return (
        <div className="w-full px-4 sm:px-0">
            <div className="max-w-6xl mx-auto">
                <h2 className="font-bold text-2xl">Welcome, James Mitchell</h2>
                <p className="text-gray-600">Manage your properties and review proposals</p>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                {ownerDashStats?.map(item => (
                    <Card
                        key={item.id}
                        className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-95 bg-linear-to-t from-slate-100 to-slate-50 hover:from-slate-200 hover:to-slate-50"
                    >
                        <CardHeader className="font-semibold text-xl">
                            <CardDescription>{item.title}</CardDescription>
                            <CardTitle className="text-2xl font-bold">
                                {item.count}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm text-gray-600">
                            {item.label}
                        </CardContent>
                    </Card>
                ))}
            </div>
{/* properties */}
            <h2 className="max-w-6xl mx-auto text-xl my-4 font-semibold">Properties</h2>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {ownerProperties?.map(item => (
                    <Card key={item.id} className="relative shadow hover:shadow-lg flex flex-col transition-all duration-300 hover:scale-95 bg-linear-to-t  hover:from-slate-100 hover:to-slate-50 ">
                        <div className="flex items-start justify-between gap-2 px-5 pt-5">
                            <CardHeader className="p-0 grow">
                                <CardDescription className="space-y-1">
                                    <p className="font-bold text-base text-black">{item.name}</p>
                                    <p className="text-sm">{item.location}</p>
                                </CardDescription>
                            </CardHeader>

                            <Badge
                                className={`h-8 self-start ${item.status === "Under Review"
                                        ? "bg-gray-200 text-black"
                                        : ""
                                    }`}
                            >
                                {item.status}
                            </Badge>
                        </div>

                        <CardContent className="flex justify-between px-5 pb-20 pt-2 text-sm">
                            <div className="space-y-2 text-muted-foreground">
                                <p>Proposal Version</p>
                                <p>Sent Date</p>
                            </div>
                            <div className="space-y-2 font-medium text-right">
                                <p>{item.proposalVersion}</p>
                                <p>{item.sentDate}</p>
                            </div>
                        </CardContent>

                        <Button
                            className={`absolute bottom-0 inset-x-0 mx-auto w-[90%] mb-4 ${item.action === "View Details"
                                    ? "bg-gray-200 text-black hover:text-white"
                                    : "hover:bg-gray-300 hover:text-black"
                                }`}
                        >

                            {item.action}
                        </Button>
                    </Card>
                ))}
            </div>
        </div>
    )
}
