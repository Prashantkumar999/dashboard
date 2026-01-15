"use client"

import {
    Card,
    CardHeader,
    CardContent,
    CardDescription,
    CardTitle,
    CardFooter,
} from "@/components/ui/card"
import { BarChart, Bar, XAxis, Tooltip, YAxis, CartesianGrid } from "recharts";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"

import cardData from "@/data/card.json"
import chartData from "@/data/chart.json"
import userData from "@/data/users.json"

const chartConfig: ChartConfig = {
    users: {
        label: "Users",
    },
    sessions: {
        label: "Sessions",
    },
}

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-gray-100 p-4 space-y-6">

            <div className="flex gap-2 lg:flex-nowrap flex-wrap ">
                {cardData.map((card) => (
                    <Card
                        key={card.id}
                        className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-95 bg-linear-to-t from-slate-100 to-slate-50 hover:from-slate-200 hover:to-slate-50"
                    >
                        <CardHeader className="font-semibold text-xl ">
                            <CardDescription>{card.title}</CardDescription>
                            <CardTitle className="text-2xl font-bold">
                                {card.number}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm text-gray-600">
                            {card.description}
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="flex flex-col lg:flex-row gap-6">


                <Card className="w-full lg:w-1/2 shadow-lg">
                    <CardHeader>
                        <CardTitle>Analytics</CardTitle>
                        <CardDescription>User and session data</CardDescription>
                    </CardHeader>

                    <CardContent className="">
                        <ChartContainer config={chartConfig} className="">
                            <BarChart data={chartData} className="">
                                <CartesianGrid />
                                <XAxis
                                    dataKey="month"
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="users" fill="#8CF3FD" />
                                <Bar dataKey="sessions" fill="#0393A0" />
                            </BarChart>
                        </ChartContainer>
                    </CardContent>
                    <CardFooter>

                    </CardFooter>
                </Card>

                <Card className="w-full lg:w-1/2 shadow-lg">
                    <CardHeader>
                        <CardTitle>Users</CardTitle>
                        <CardDescription>Recent users</CardDescription>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Orders</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {userData.map((user) => (
                                    <TableRow key={user.id} className="h-14">
                                        <TableCell className="px-3 py-2">{user.name}</TableCell>
                                        <TableCell className="px-3 py-2">{user.email}</TableCell>
                                        <TableCell className="px-3 py-2">
                                            <span
                                                className={`px-2 py-1 text-xs rounded ${user.status === "Active"
                                                    ? "bg-green-200 text-green-800"
                                                    : "bg-red-200 text-red-800"
                                                    }`}
                                            >
                                                {user.status}
                                            </span>
                                        </TableCell>
                                        <TableCell className="px-3 py-2">{user.orders}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

            </div>
        </div>
    )
}
