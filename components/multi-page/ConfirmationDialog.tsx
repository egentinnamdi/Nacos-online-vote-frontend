import React from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Info } from "lucide-react";
import { Button } from "../ui/button";

export default function ConfirmationDialog({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="space-y-3">
        <DialogHeader>
          <DialogTitle className="text-nacos text-2xl">
            Confirmation
          </DialogTitle>
          <DialogDescription className="text-center font-medium text-base">
            You're selecting this candidate for this position.
          </DialogDescription>
        </DialogHeader>
        <div className="flex  items-center gap-3">
          <Info className="w-1/4 mb-2" size={30} />
          <p className="text-justify text-sm font-medium">
            After selecting a candidate for each position, proceed to the ballot
            page to review and cast your final vote.
          </p>
        </div>
        <DialogFooter className="">
          <DialogClose asChild>
            <Button className="border h-11 border-nacos " variant="outline">
              Cancel
            </Button>
          </DialogClose>
          <Button className="bg-nacos h-11">Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
