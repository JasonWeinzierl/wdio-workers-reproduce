import { expect, driver, $ } from '@wdio/globals'

describe('test-00', () => {
    it('should wait for 10 seconds', async () => {
        console.log('Waiting for 10 seconds...');

        await driver.pause(10)

        // Prove something is visible.
        await expect($('android.widget.FrameLayout')).toBeDisplayed()
    })
})

