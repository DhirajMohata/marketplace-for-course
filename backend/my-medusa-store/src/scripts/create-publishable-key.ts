import { ExecArgs } from "@medusajs/framework/types"
import {
    createApiKeysWorkflow,
    linkSalesChannelsToApiKeyWorkflow,
} from "@medusajs/medusa/core-flows"
import { Modules } from "@medusajs/framework/utils"

export default async function createPublishableKey({ container }: ExecArgs) {
    const salesChannelModuleService = container.resolve(Modules.SALES_CHANNEL)

    let channels = await salesChannelModuleService.listSalesChannels({
        name: "Default Sales Channel",
    })

    if (!channels.length) {
        channels = await salesChannelModuleService.listSalesChannels({})
    }

    const { result: apiKeys } = await createApiKeysWorkflow(container).run({
        input: {
            api_keys: [
                { title: "Webshop", type: "publishable", created_by: "setup" },
            ],
        },
    })

    const key = apiKeys[0]

    if (channels.length) {
        await linkSalesChannelsToApiKeyWorkflow(container).run({
            input: {
                id: key.id,
                add: [channels[0].id],
            },
        })
    }

    console.log(JSON.stringify({ publishable_api_key: key.token || key.id }))
}


