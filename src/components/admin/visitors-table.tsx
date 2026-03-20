"use client";

import * as React from "react";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { adminToggleUserBlock } from "@/lib/actions";
import type { User } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Ban, CheckCircle, Loader2 } from "lucide-react";

interface VisitorsTableProps {
  users: User[];
  onAction: () => Promise<void>;
}

function BlockToggleButton({ user, onAction }: { user: User, onAction: () => Promise<void> }) {
  const { toast } = useToast();
  const [isPending, startTransition] = React.useTransition();

  const handleToggle = () => {
    startTransition(async () => {
      const result = await adminToggleUserBlock(user.id);
      if (result.error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
      } else {
        toast({
          title: "Success",
          description: `${user.name} has been ${result.data?.isBlocked ? 'blocked' : 'unblocked'}.`,
        });
        await onAction();
      }
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant={user.isBlocked ? "outline" : "destructive"} size="sm" disabled={isPending}>
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : user.isBlocked ? (
            <CheckCircle className="mr-2 h-4 w-4" />
          ) : (
            <Ban className="mr-2 h-4 w-4" />
          )}
          {user.isBlocked ? 'Unblock' : 'Block'}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action will {user.isBlocked ? "unblock" : "block"} {user.name} and {user.isBlocked ? "allow" : "prevent"} them from accessing the library.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleToggle}
            className={user.isBlocked ? "" : "bg-destructive text-destructive-foreground hover:bg-destructive/90"}
          >
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function VisitorsTable({ users, onAction }: VisitorsTableProps) {
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>College/Office</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{user.name}</span>
                </div>
              </TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.college}</TableCell>
              <TableCell>
                <Badge variant={user.isBlocked ? "destructive" : "default"}>
                  {user.isBlocked ? "Blocked" : "Active"}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <BlockToggleButton user={user} onAction={onAction} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
