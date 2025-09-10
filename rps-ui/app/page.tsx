"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RPS_ABI } from "@/lib/abis/rps-abi";
import {
  Transaction,
  TransactionButton,
} from "@coinbase/onchainkit/transaction";
import { useCallback, useMemo, useState } from "react";
import { ContractFunctionParameters } from "viem";
import { useChainId, useWriteContract } from "wagmi";
import { useRouter } from "next/navigation";
import { decodeEventLog } from "viem";
import { ADDRESS_RPS } from "@/lib/token-address";

export default function App() {
  const chainId = useChainId();
  const router = useRouter();
  const [joinId, setJoinId] = useState<string>("");
  const { writeContract } = useWriteContract();

  const createGameContracts = useMemo(
    () =>
      [
        {
          address: ADDRESS_RPS,
          abi: RPS_ABI,
          functionName: "createGame",
          args: [],
        },
      ] as unknown as ContractFunctionParameters[],
    []
  );

  const joinGameContracts = useMemo(
    () =>
      (!joinId
        ? []
        : [
            {
              address: ADDRESS_RPS,
              abi: RPS_ABI,
              functionName: "joinGame",
              args: [BigInt(joinId)],
            },
          ]) as unknown as ContractFunctionParameters[],
    [joinId]
  );

  const onSuccessJoin = useCallback(() => {
    router.push(`room/${joinId}`);
  }, [joinId, router]);

  const onSuccessCreate = useCallback(
    (response: any) => {
      if (response?.transactionReceipts?.[0]) {
        const receipt = response.transactionReceipts[0];
        const gameCreatedLog = receipt.logs?.find((log: any) => {
          try {
            const decoded = decodeEventLog({
              abi: RPS_ABI,
              data: log.data,
              topics: log.topics,
            });
            return decoded.eventName === "GameCreated";
          } catch {
            return false;
          }
        });

        if (gameCreatedLog) {
          try {
            const decoded = decodeEventLog({
              abi: RPS_ABI,
              data: gameCreatedLog.data,
              topics: gameCreatedLog.topics,
            });

            if (decoded.eventName === "GameCreated" && decoded.args) {
              const gameId = (decoded.args as any).gameId;
              router.push(`room/${gameId.toString()}`);
            }
          } catch (error) {
            console.error("Error decoding GameCreated event:", error);
          }
        }
      }
    },
    [router]
  );

  return (
    <div className="flex flex-col px-4 items-center justify-center min-h-[calc(100vh-80px)] gap-3 bg-blue-100">
      <Button asChild>
        <Transaction
          calls={createGameContracts}
          chainId={chainId}
          onSuccess={onSuccessCreate}
        >
          <TransactionButton
            className="bg-transparent opacity-100 hover:bg-transparent active:bg-transparent"
            text={"Create Game"}
          />
        </Transaction>
      </Button>

      <Dialog>
        <DialogTrigger asChild>
          <Button variant={"neutral"} className="w-full">
            Join Game
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] bg-blue-100">
          <DialogHeader>
            <DialogTitle>Join Room</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Game ID
              </Label>
              <Input
                value={joinId}
                id="name"
                className="col-span-3"
                type="number"
                onChange={(e) => setJoinId(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button asChild>
              <Transaction
                calls={joinGameContracts}
                chainId={chainId}
                onSuccess={onSuccessJoin}
              >
                <TransactionButton
                  className="bg-transparent opacity-100 hover:bg-transparent active:bg-transparent"
                  text={"Join Game"}
                />
              </Transaction>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
