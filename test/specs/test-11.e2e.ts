import { expect, driver, $ } from '@wdio/globals'

describe('test-11', () => {
    it('should wait for 0.2 seconds', async () => {
        console.log('Waiting for 0.2 seconds...');

        await driver.pause(200)

        // Prove something is visible.
        await expect($('android.widget.FrameLayout')).toBeDisplayed()
    })
})

