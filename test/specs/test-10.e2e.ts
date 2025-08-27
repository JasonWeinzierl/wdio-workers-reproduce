import { expect, driver, $ } from '@wdio/globals'

describe('test-10', () => {
    it('should wait for 0.5 seconds', async () => {
        console.log('Waiting for 0.5 seconds...');

        await driver.pause(500)

        // Prove something is visible.
        await expect($('android.widget.FrameLayout')).toBeDisplayed()
    })
})

