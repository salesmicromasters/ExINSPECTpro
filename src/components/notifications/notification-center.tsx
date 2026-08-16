"use client";

import { useState } from "react";
import { Bell, CheckCircle2, AlertTriangle, Clock, ShieldAlert, FileText, Check, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLocalStore } from "@/lib/store";
import Link from "next/link";

export function NotificationCenter() {
  const { notifications, markNotificationRead } = useLocalStore();
  const [open, setOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type?: string, severity?: string) => {
    if (severity === "critical") return <ShieldAlert className="h-4 w-4 text-red-500" />;
    if (type === "inspection_due") return <Clock className="h-4 w-4 text-amber-500" />;
    if (type === "hydro_due") return <AlertTriangle className="h-4 w-4 text-orange-500" />;
    if (type === "approval_required") return <FileText className="h-4 w-4 text-blue-500" />;
    return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-muted">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white shadow-md animate-pulse">
              {unreadCount}
            </span>
          )}
          <span className="sr-only">Notifications</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 sm:w-96 p-0" align="end">
        <div className="flex items-center justify-between border-b p-3 bg-muted/40">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-primary" />
            <h4 className="text-sm font-semibold">Live System Alerts</h4>
            {unreadCount > 0 && (
              <Badge variant="secondary" className="text-xs bg-red-500/10 text-red-500 font-bold">
                {unreadCount} New
              </Badge>
            )}
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-7 text-xs text-muted-foreground hover:text-foreground"
            onClick={() => notifications.forEach(n => markNotificationRead(n.id))}
          >
            Mark all read
          </Button>
        </div>

        <ScrollArea className="h-80">
          <div className="divide-y">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-sm text-muted-foreground">
                No active notifications. All systems are compliant!
              </div>
            ) : (
              notifications.map((notif) => (
                <div 
                  key={notif.id}
                  className={`p-3 transition-colors hover:bg-muted/50 ${!notif.read ? "bg-primary/5" : ""}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 rounded-full p-1.5 bg-background shadow-xs border">
                      {getIcon(notif.type, notif.severity)}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold leading-none">{notif.title}</p>
                        <span className="text-[10px] text-muted-foreground">{notif.timestamp?.split(" ")[1] || "Just now"}</span>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {notif.message || notif.title}
                      </p>
                      <div className="flex items-center justify-between pt-1">
                        {notif.link ? (
                          <Link 
                            href={notif.link}
                            onClick={() => {
                              markNotificationRead(notif.id);
                              setOpen(false);
                            }}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                          >
                            View details <ExternalLink className="h-3 w-3" />
                          </Link>
                        ) : <span />}
                        {!notif.read && (
                          <button
                            onClick={() => markNotificationRead(notif.id)}
                            className="text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-0.5"
                          >
                            <Check className="h-3 w-3" /> Dismiss
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
